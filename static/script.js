const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const previewContainer = document.getElementById('previewContainer');
const imagePreview = document.getElementById('imagePreview');
const removeBtn = document.getElementById('removeBtn');
const placeholderText = document.getElementById('placeholderText');
const loader = document.getElementById('loader');
const predictionCard = document.getElementById('predictionCard');
const resultName = document.getElementById('resultName');
const confidenceBar = document.getElementById('confidenceBar');
const confidenceValue = document.getElementById('confidenceValue');

// Description elements
const descriptionPlaceholder = document.getElementById('descriptionPlaceholder');
const descriptionCard = document.getElementById('descriptionCard');
const descSpiceName = document.getElementById('descSpiceName');
const descAlias = document.getElementById('descAlias');
const descTaste = document.getElementById('descTaste');
const descUsage = document.getElementById('descUsage');
const descVisual = document.getElementById('descVisual');
const descTips = document.getElementById('descTips');
const descTags = document.getElementById('descTags');

// Tab Switching Logic
function switchTab(tabName, event) {
    if (event) event.preventDefault();

    // Update Nav Active State
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Only add active class if it's one of our internal tabs (contact is external)
    if (event && event.currentTarget.classList.contains('nav-item')) {
        event.currentTarget.classList.add('active');
    }

    // Hide all sections
    document.getElementById('home-section').classList.add('hidden');
    document.getElementById('about-section').classList.add('hidden');

    const subtitle = document.getElementById('header-subtitle');

    // Show selected section
    if (tabName === 'home') {
        document.getElementById('home-section').classList.remove('hidden');
        if (subtitle) subtitle.classList.remove('hidden');
    } else if (tabName === 'about') {
        document.getElementById('about-section').classList.remove('hidden');
        if (subtitle) subtitle.classList.add('hidden');
    }
}

// Event Listeners for Drag & Drop
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        handleFile(e.dataTransfer.files[0]);
    }
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length) {
        handleFile(fileInput.files[0]);
    }
});

removeBtn.addEventListener('click', () => {
    fileInput.value = '';
    resetUI();
});

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Mohon unggah file gambar.');
        return;
    }

    // Show Preview
    const reader = new FileReader();
    reader.onload = (e) => {
        imagePreview.src = e.target.result;
        dropZone.classList.add('hidden');
        previewContainer.classList.remove('hidden');

        // Start Prediction
        predictImage(file);
    };
    reader.readAsDataURL(file);
}

function resetUI() {
    dropZone.classList.remove('hidden');
    previewContainer.classList.add('hidden');
    placeholderText.classList.remove('hidden');
    predictionCard.classList.add('hidden');
    loader.classList.add('hidden');
    imagePreview.src = '';

    // Reset description section
    descriptionPlaceholder.classList.remove('hidden');
    descriptionCard.classList.add('hidden');
}

async function predictImage(file) {
    // UI State: Loading
    placeholderText.classList.add('hidden');
    predictionCard.classList.add('hidden');
    loader.classList.remove('hidden');

    // Also hide description card during loading
    descriptionPlaceholder.classList.remove('hidden');
    descriptionCard.classList.add('hidden');

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        // UI State: Result
        loader.classList.add('hidden');

        if (data.error) {
            alert('Error: ' + data.error);
            resetUI();
        } else {
            showResult(data);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan koneksi.');
        loader.classList.add('hidden');
        resetUI();
    }
}

function showResult(data) {
    predictionCard.classList.remove('hidden');
    resultName.textContent = data.class;

    // Animate Confidence Bar
    const confidence = parseFloat(data.confidence);
    confidenceValue.textContent = data.confidence;

    // Reset width first to trigger animation
    confidenceBar.style.width = '0%';
    setTimeout(() => {
        confidenceBar.style.width = `${confidence}%`;
    }, 100);

    // Show spice description
    showDescription(data.class);
}

function showDescription(className) {
    // Normalize class name to match data keys (lowercase)
    const key = className.toLowerCase();

    // Get spice data
    const spiceData = SPICES_DATA[key];

    if (spiceData) {
        // Hide placeholder, show card
        descriptionPlaceholder.classList.add('hidden');
        descriptionCard.classList.remove('hidden');

        // Populate data
        descSpiceName.textContent = className;
        descAlias.textContent = spiceData.namaLain || '-';
        descTaste.textContent = spiceData.profil || '-';
        descUsage.textContent = spiceData.pemakaian || '-';
        descVisual.textContent = spiceData.visual || '-';
        descTips.textContent = spiceData.tips || '-';

        // Clear and populate tags
        descTags.innerHTML = '';
        if (spiceData.tags && spiceData.tags.length > 0) {
            spiceData.tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = `desc-tag ${tag}`;
                tagElement.textContent = tag;
                descTags.appendChild(tagElement);
            });
        }
    } else {
        // If no data found, show placeholder with message
        descriptionPlaceholder.classList.remove('hidden');
        descriptionCard.classList.add('hidden');
        descriptionPlaceholder.querySelector('p').textContent = 'Data keterangan tidak tersedia untuk rempah ini.';
    }
}
