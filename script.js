// Elementos DOM
const totalInvestmentInput = document.getElementById('totalInvestment');
const updateTotalBtn = document.getElementById('updateTotalBtn');
const assetNameInput = document.getElementById('assetName');
const assetPercentageInput = document.getElementById('assetPercentage');
const addAssetBtn = document.getElementById('addAssetBtn');
const assetsTableBody = document.getElementById('assetsTableBody');
const emptyState = document.getElementById('emptyState');
const totalValueElement = document.getElementById('totalValue');
const totalAllocatedElement = document.getElementById('totalAllocated');
const remainingPercentageElement = document.getElementById('remainingPercentage');

// Dados da aplicação
let totalInvestment = 0;
let assets = [];

// Event Listeners - Só adiciona se os elementos existirem
if (updateTotalBtn) {
    updateTotalBtn.addEventListener('click', updateTotalInvestment);
}

if (addAssetBtn) {
    addAssetBtn.addEventListener('click', addAsset);
}

// Carregar dados salvos ao iniciar
window.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    updateUI();
});

// Função para atualizar o valor total do investimento
function updateTotalInvestment() {
    const value = parseFloat(totalInvestmentInput.value);
    if (isNaN(value) || value < 0) {
        alert('Por favor, insira um valor válido.');
        return;
    }
    
    totalInvestment = value;
    saveData();
    updateUI();
    totalInvestmentInput.value = '';
}

// Função para adicionar um ativo
function addAsset() {
    const name = assetNameInput.value.trim();
    const percentage = parseFloat(assetPercentageInput.value);
    
    if (name === '') {
        alert('Por favor, insira um nome para o ativo.');
        return;
    }
    
    if (isNaN(percentage) || percentage <= 0) {
        alert('Por favor, insira uma porcentagem válida.');
        return;
    }
    
    // Verificar se a porcentagem total não ultrapassa 100%
    const currentTotalPercentage = assets.reduce((total, asset) => total + asset.percentage, 0);
    if (currentTotalPercentage + percentage > 100) {
        alert(`A porcentagem total não pode ultrapassar 100%. Atualmente você tem ${currentTotalPercentage}% alocado.`);
        return;
    }
    
    assets.push({
        id: Date.now(),
        name: name,
        percentage: percentage
    });
    
    saveData();
    updateUI();
    
    // Limpar os campos
    assetNameInput.value = '';
    assetPercentageInput.value = '';
}

// Função para remover um ativo
function removeAsset(id) {
    assets = assets.filter(asset => asset.id !== id);
    saveData();
    updateUI();
}

// Função para atualizar a interface do usuário
function updateUI() {
    // Atualizar a tabela de ativos
    if (assetsTableBody) {
        assetsTableBody.innerHTML = '';
    }
    
    if (assets.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
    } else {
        if (emptyState) emptyState.style.display = 'none';
        
        assets.forEach(asset => {
            const value = totalInvestment * (asset.percentage / 100);
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${asset.name}</td>
                <td>${asset.percentage}%</td>
                <td>R$ ${value.toFixed(2)}</td>
                <td><button class="btn-danger" onclick="removeAsset(${asset.id})">Remover</button></td>
            `;
            
            if (assetsTableBody) {
                assetsTableBody.appendChild(row);
            }
        });
    }
    
    // Atualizar o resumo
    const totalAllocated = assets.reduce((total, asset) => total + asset.percentage, 0);
    const remainingPercentage = 100 - totalAllocated;
    
    if (totalValueElement) totalValueElement.textContent = `R$ ${totalInvestment.toFixed(2)}`;
    if (totalAllocatedElement) totalAllocatedElement.textContent = `${totalAllocated}%`;
    if (remainingPercentageElement) remainingPercentageElement.textContent = `${remainingPercentage}%`;
}

// Função para salvar dados no localStorage
function saveData() {
    const data = {
        totalInvestment: totalInvestment,
        assets: assets
    };
    localStorage.setItem('investmentData', JSON.stringify(data));
}

// Função para carregar dados do localStorage
function loadSavedData() {
    const savedData = localStorage.getItem('investmentData');
    if (savedData) {
        const data = JSON.parse(savedData);
        totalInvestment = data.totalInvestment || 0;
        assets = data.assets || [];
        
        if (totalInvestment > 0 && totalInvestmentInput) {
            totalInvestmentInput.value = totalInvestment;
        }
    }
}