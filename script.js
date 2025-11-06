// Sürdürülebilirlik Portalı - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Sayfa yüklendiğinde animasyonları başlat
    initAnimations();
    
    // Doküman kartlarına hover efektleri ekle
    addCardInteractions();
    
    // Scroll animasyonlarını ekle
    addScrollAnimations();
});

// Animasyonları başlat
function initAnimations() {
    const cards = document.querySelectorAll('.document-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
}

// Kart etkileşimlerini ekle
function addCardInteractions() {
    const cards = document.querySelectorAll('.document-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
    
    // Link tıklama istatistikleri
    const links = document.querySelectorAll('.document-link');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const documentTitle = this.closest('.document-card').querySelector('.document-title').textContent;
            console.log(`Doküman açıldı: ${documentTitle}`);
            
            // Analytics entegrasyonu için hazır
            // trackDocumentView(documentTitle);
        });
    });
}

// Scroll animasyonlarını ekle
function addScrollAnimations() {
    const sections = document.querySelectorAll('.report-section, .policies-section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}


// Doküman sayısını göster
function displayDocumentStats() {
    const reportDocs = document.querySelector('.report-section .documents-grid').children.length;
    const policyDocs = document.querySelector('.policies-section .documents-grid').children.length;
    
    console.log(`Toplam Doküman: ${reportDocs + policyDocs}`);
    console.log(`- Raporlama: ${reportDocs}`);
    console.log(`- Politikalar ve Diğer: ${policyDocs}`);
}

// Sayfa yüklendiğinde istatistikleri göster
window.addEventListener('load', displayDocumentStats);

// Arama fonksiyonu (gelecekte eklenebilir)
function searchDocuments(query) {
    const cards = document.querySelectorAll('.document-card');
    const searchTerm = query.toLowerCase();
    
    cards.forEach(card => {
        const title = card.querySelector('.document-title').textContent.toLowerCase();
        const desc = card.querySelector('.document-desc').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || desc.includes(searchTerm)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// Yazdırma öncesi optimizasyon
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.document-card').forEach(card => {
        card.style.pageBreakInside = 'avoid';
    });
});

// Klavye erişilebilirliği
document.addEventListener('keydown', (e) => {
    // Enter tuşu ile link aktivasyonu
    if (e.key === 'Enter' && e.target.classList.contains('document-card')) {
        const link = e.target.querySelector('.document-link');
        if (link) link.click();
    }
});

// Performans optimizasyonu için lazy loading
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                card.classList.add('loaded');
                imageObserver.unobserve(card);
            }
        });
    });
    
    document.querySelectorAll('.document-card').forEach(card => {
        imageObserver.observe(card);
    });
}

