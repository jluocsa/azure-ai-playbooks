use serde::Serialize;
use std::{collections::HashSet, env, fs, path::Path, process::ExitCode};
use tree_sitter::{Language, Node, Parser};

const USAGE: &str = "Usage: pcr-lint [--json] <file.js|file.ts>...";
const DYNAMIC_IDENTIFIERS: &[&str] = &[
    "userid",
    "requestid",
    "uuid4",
    "traceid",
    "engagementid",
    "engagementcode",
    "matterid",
    "clientid",
    "costcenter",
];

#[derive(Serialize)]
struct Finding<'a> {
    rule: &'static str,
    file: &'a str,
    line: usize,
    message: &'static str,
}

fn children(node: Node<'_>) -> impl Iterator<Item = Node<'_>> {
    std::iter::successors(node.named_child(0), Node::next_named_sibling)
        .filter(|child| child.kind() != "comment")
}

fn text<'a>(node: Node<'_>, source: &'a str) -> &'a str {
    &source[node.byte_range()]
}

fn property_name<'a>(node: Node<'_>, source: &'a str) -> Option<&'a str> {
    match node.kind() {
        "identifier" | "property_identifier" | "shorthand_property_identifier" | "number" => {
            Some(text(node, source))
        }
        "string" => {
            let quoted = text(node, source);
            let value = &quoted[1..quoted.len() - 1];
            (!value.contains('\\')).then_some(value)
        }
        _ => None,
    }
}

fn sdk_clients<'a>(root: Node<'_>, source: &'a str) -> HashSet<&'a str> {
    let mut constructors = HashSet::new();
    for import in children(root).filter(|node| node.kind() == "import_statement") {
        if import
            .child_by_field_name("source")
            .and_then(|node| property_name(node, source))
            != Some("openai")
        {
            continue;
        }
        for binding in children(import)
            .filter(|node| node.kind() == "import_clause")
            .flat_map(children)
        {
            match binding.kind() {
                "identifier" => {
                    constructors.insert(text(binding, source));
                }
                "named_imports" => {
                    for specifier in children(binding) {
                        if let Some(name) = specifier.child_by_field_name("name")
                            && matches!(text(name, source), "OpenAI" | "AzureOpenAI")
                        {
                            let local = specifier.child_by_field_name("alias").unwrap_or(name);
                            constructors.insert(text(local, source));
                        }
                    }
                }
                _ => {}
            }
        }
    }

    children(root)
        .filter(|node| {
            node.kind() == "lexical_declaration"
                && node
                    .child(0)
                    .is_some_and(|keyword| keyword.kind() == "const")
        })
        .flat_map(children)
        .filter_map(|declaration| {
            let name = declaration.child_by_field_name("name")?;
            let value = declaration.child_by_field_name("value")?;
            let constructor = value.child_by_field_name("constructor")?;
            (name.kind() == "identifier"
                && value.kind() == "new_expression"
                && constructors.contains(text(constructor, source)))
            .then(|| text(name, source))
        })
        .collect()
}

fn member_receiver<'a>(node: Node<'a>, member: &str, source: &str) -> Option<Node<'a>> {
    let property = node.child_by_field_name("property")?;
    if node.kind() == "member_expression" && text(property, source) == member {
        node.child_by_field_name("object")
    } else {
        None
    }
}

fn dynamic_key(node: Node<'_>, source: &str) -> bool {
    let mut pending = vec![node];
    while let Some(node) = pending.pop() {
        if matches!(node.kind(), "identifier" | "property_identifier") {
            let name = text(node, source).replace('_', "").to_ascii_lowercase();
            if DYNAMIC_IDENTIFIERS
                .iter()
                .any(|marker| name.contains(marker))
            {
                return true;
            }
        }
        pending.extend(children(node));
    }
    false
}

fn key_finding(options: Node<'_>, source: &str) -> Option<&'static str> {
    let mut key_value = None;
    for option in children(options) {
        match option.kind() {
            "pair" => {
                let name = property_name(option.child_by_field_name("key")?, source)?;
                if name == "prompt_cache_key" {
                    key_value = option.child_by_field_name("value");
                }
            }
            "shorthand_property_identifier" => {
                if text(option, source) == "prompt_cache_key" {
                    key_value = Some(option);
                }
            }
            // A spread or computed property can supply or override the key.
            _ => return None,
        }
    }

    match key_value {
        None => Some("LLM create() call omits prompt_cache_key."),
        Some(value) if dynamic_key(value, source) => {
            Some("prompt_cache_key uses a high-cardinality request or user identifier.")
        }
        _ => None,
    }
}

fn check_call<'a>(
    mut value: Node<'_>,
    clients: &HashSet<&str>,
    file: &'a str,
    source: &str,
) -> Option<Finding<'a>> {
    while matches!(
        value.kind(),
        "await_expression" | "parenthesized_expression"
    ) {
        value = children(value).next()?;
    }
    if value.kind() != "call_expression" {
        return None;
    }

    let service = member_receiver(value.child_by_field_name("function")?, "create", source)?;
    let receiver = member_receiver(service, "responses", source).or_else(|| {
        let chat = member_receiver(service, "completions", source)?;
        member_receiver(chat, "chat", source)
    })?;
    if receiver.kind() != "identifier" || !clients.contains(text(receiver, source)) {
        return None;
    }

    let options = children(value.child_by_field_name("arguments")?).next()?;
    if options.kind() != "object" {
        return None;
    }
    Some(Finding {
        rule: "PCR001",
        file,
        line: value.start_position().row + 1,
        message: key_finding(options, source)?,
    })
}

fn scan_file(file: &str) -> Result<Vec<Finding<'_>>, String> {
    let language: Language = match Path::new(file).extension().and_then(|ext| ext.to_str()) {
        Some("js") => tree_sitter_javascript::LANGUAGE.into(),
        Some("ts") => tree_sitter_typescript::LANGUAGE_TYPESCRIPT.into(),
        _ => return Err("expected a .js or .ts file".into()),
    };
    let source = fs::read_to_string(file).map_err(|error| error.to_string())?;
    let mut parser = Parser::new();
    parser
        .set_language(&language)
        .map_err(|error| error.to_string())?;
    let tree = parser
        .parse(&source, None)
        .ok_or("parser did not return a tree")?;
    let root = tree.root_node();
    if root.has_error() {
        return Err("file contains invalid JavaScript or TypeScript syntax".into());
    }
    let clients = sdk_clients(root, &source);
    let requests = children(root).flat_map(|statement| {
        children(statement).filter_map(move |node| match statement.kind() {
            "expression_statement" => Some(node),
            "lexical_declaration" | "variable_declaration" => node.child_by_field_name("value"),
            _ => None,
        })
    });
    Ok(requests
        .filter_map(|value| check_call(value, &clients, file, &source))
        .collect())
}

fn run() -> Result<ExitCode, String> {
    let mut paths = Vec::new();
    let mut json = false;
    for arg in env::args_os().skip(1) {
        let arg = arg.into_string().map_err(|_| "arguments must be UTF-8")?;
        match arg.as_str() {
            "--help" | "-h" => {
                println!("{USAGE}");
                return Ok(ExitCode::SUCCESS);
            }
            "--json" => json = true,
            _ if arg.starts_with('-') => return Err(format!("unknown option {arg}\n{USAGE}")),
            _ => paths.push(arg),
        }
    }
    if paths.is_empty() {
        return Err(USAGE.into());
    }

    let mut findings = Vec::new();
    for path in &paths {
        findings.extend(scan_file(path).map_err(|error| format!("{path}: {error}"))?);
    }
    if json {
        let report = serde_json::to_string_pretty(&findings).map_err(|error| error.to_string())?;
        println!("{report}");
    } else {
        for finding in &findings {
            println!(
                "{}:{}: [{}] {}",
                finding.file, finding.line, finding.rule, finding.message
            );
        }
    }
    Ok(if findings.is_empty() {
        ExitCode::SUCCESS
    } else {
        ExitCode::from(1)
    })
}

fn main() -> ExitCode {
    match run() {
        Ok(code) => code,
        Err(error) => {
            eprintln!("pcr-lint: {error}");
            ExitCode::from(2)
        }
    }
}
