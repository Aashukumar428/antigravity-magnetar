import re

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Sticky Header and Footer
    content = content.replace("padding: '12px 20px'", "padding: '10px 16px'")
    content = content.replace("padding: '16px 20px'", "padding: '12px 16px'")

    # Step cards
    content = content.replace("padding: '20px'", "padding: '16px'")
    content = content.replace("marginBottom: '20px'", "marginBottom: '12px'")
    content = content.replace("marginBottom: '32px'", "marginBottom: '16px'")
    content = content.replace("marginBottom: '16px'", "marginBottom: '12px'")
    
    # Gaps
    content = content.replace("gap: '16px'", "gap: '12px'")
    content = content.replace("gap: '24px'", "gap: '16px'")
    
    # Inputs padding
    content = content.replace("padding: '10px 12px'", "padding: '8px 10px'")
    content = content.replace("padding: '12px'", "padding: '8px'")
    
    with open(filepath, 'w') as f:
        f.write(content)

process_file('src/modules/items/components/ItemCreateFlow.jsx')
process_file('src/modules/items/components/StepProgressBar.jsx')
print("Done compacting styles.")
