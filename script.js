let itemCount = 0;
let blockCount = 0;

function addItem() {
    itemCount++;
    const container = document.getElementById('itemsContainer');
    const entry = document.createElement('div');
    entry.className = 'item-block-entry';
    entry.id = `item-${itemCount}`;
    entry.innerHTML = `
        <h3>Item #${itemCount}</h3>
        <button type="button" class="remove-btn" onclick="removeItem(${itemCount})">Remove</button>
        <div class="form-group">
            <label>Item Name:</label>
            <input type="text" name="item-name-${itemCount}" required placeholder="Diamond Sword">
        </div>
    `;
    container.appendChild(entry);
}

function removeItem(id) {
    const entry = document.getElementById(`item-${id}`);
    if (entry) {
        entry.remove();
    }
}

function addBlock() {
    blockCount++;
    const container = document.getElementById('blocksContainer');
    const entry = document.createElement('div');
    entry.className = 'item-block-entry';
    entry.id = `block-${blockCount}`;
    entry.innerHTML = `
        <h3>Block #${blockCount}</h3>
        <button type="button" class="remove-btn" onclick="removeBlock(${blockCount})">Remove</button>
        <div class="form-group">
            <label>Block Name:</label>
            <input type="text" name="block-name-${blockCount}" required placeholder="Custom Block">
        </div>
        <div class="form-group">
            <label>Hardness (0.0 - 50.0):</label>
            <input type="number" name="block-hardness-${blockCount}" step="0.1" min="0" max="50" value="1.5" required>
        </div>
    `;
    container.appendChild(entry);
}

function removeBlock(id) {
    const entry = document.getElementById(`block-${id}`);
    if (entry) {
        entry.remove();
    }
}

function showStatus(message, type) {
    const status = document.getElementById('status');
    status.textContent = message;
    status.className = `status ${type}`;
    status.classList.remove('hidden');
    
    if (type === 'success' || type === 'error') {
        setTimeout(() => {
            status.classList.add('hidden');
        }, 5000);
    }
}

document.getElementById('modForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const generateBtn = document.getElementById('generateBtn');
    generateBtn.disabled = true;
    generateBtn.textContent = '⏳ Generating Mod...';
    
    showStatus('Generating your mod, please wait...', 'loading');
    
    // Collect form data
    const formData = {
        modId: document.getElementById('modId').value.trim().toLowerCase(),
        modName: document.getElementById('modName').value.trim(),
        modVersion: document.getElementById('modVersion').value.trim(),
        author: document.getElementById('author').value.trim(),
        description: document.getElementById('description').value.trim() || 'A generated mod',
        items: [],
        blocks: []
    };
    
    // Collect items
    for (let i = 1; i <= itemCount; i++) {
        const entry = document.getElementById(`item-${i}`);
        if (entry) {
            const nameInput = entry.querySelector(`input[name="item-name-${i}"]`);
            if (nameInput && nameInput.value.trim()) {
                formData.items.push({
                    name: nameInput.value.trim()
                });
            }
        }
    }
    
    // Collect blocks
    for (let i = 1; i <= blockCount; i++) {
        const entry = document.getElementById(`block-${i}`);
        if (entry) {
            const nameInput = entry.querySelector(`input[name="block-name-${i}"]`);
            const hardnessInput = entry.querySelector(`input[name="block-hardness-${i}"]`);
            if (nameInput && nameInput.value.trim()) {
                formData.blocks.push({
                    name: nameInput.value.trim(),
                    hardness: parseFloat(hardnessInput.value) || 1.5
                });
            }
        }
    }
    
    try {
        const response = await fetch('/api/generate-mod', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to generate mod');
        }
        
        // Get the blob and create download link
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${formData.modName.replace(/\s+/g, '')}-${formData.modVersion}.zip`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        showStatus(`✅ Mod generated successfully! Download started.`, 'success');
        
    } catch (error) {
        console.error('Error:', error);
        showStatus(`❌ Error: ${error.message}`, 'error');
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = '🚀 Generate Mod';
    }
});

// Add initial item and block on page load
window.addEventListener('DOMContentLoaded', () => {
    addItem();
    addBlock();
});
