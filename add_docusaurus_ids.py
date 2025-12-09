import sys
import os

def add_id_frontmatter(file_path, base_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Generate ID from file path
    relative_path = os.path.relpath(file_path, base_path)
    # Remove extension and replace separators with hyphens
    doc_id = os.path.splitext(relative_path)[0].replace(os.sep, '-')

    # Check for existing front matter
    if content.startswith('---'):
        lines = content.splitlines()
        try:
            first_dash = lines.index('---', 0)
            second_dash = lines.index('---', first_dash + 1)
            front_matter_block = lines[first_dash + 1:second_dash]
            
            # Check if 'id:' already exists in front matter
            for line in front_matter_block:
                if line.strip().startswith('id:'):
                    print(f"ID already exists in front matter for {file_path}. Skipping.")
                    return
            
            # Add id to existing front matter
            lines.insert(second_dash, f"id: {doc_id}")
            new_content = "\n".join(lines)
        except ValueError: # Only one '---' found or no closing '---'
            # If front matter is malformed or just an opening ---, create new one
            new_content = f"---\nid: {doc_id}\n---\n" + content
    else:
        # No front matter, add a new one
        new_content = f"---\nid: {doc_id}\n---\n" + content

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Added id: {doc_id} to {file_path}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python add_docusaurus_ids.py <base_path_for_id_generation> <file_path1> <file_path2> ...")
        sys.exit(1)

    base_path = sys.argv[1]
    file_paths = sys.argv[2:]

    for path in file_paths:
        add_id_frontmatter(path, base_path)
