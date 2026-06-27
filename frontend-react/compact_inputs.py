def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # EnhancedItemNameInput
    content = content.replace("padding: '12px 40px 12px 14px'", "padding: '10px 36px 10px 12px'")
    content = content.replace("marginBottom: '6px'", "marginBottom: '4px'")
    content = content.replace("padding: '10px 12px'", "padding: '8px 10px'")
    
    # CategoryDropdown
    content = content.replace("padding: '10px 14px'", "padding: '8px 12px'")
    content = content.replace("minHeight: '40px'", "minHeight: '36px'")
    
    with open(filepath, 'w') as f:
        f.write(content)

process_file('src/modules/items/components/EnhancedItemNameInput.jsx')
process_file('src/modules/items/components/CategoryDropdown.jsx')
print("Done compacting inputs.")
