// Website bán giày Sneaker - JavaScript

// DOM Elements
const preloader = document.getElementById('preloader');
const header = document.getElementById('header');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');
const cartToggle = document.getElementById('cartToggle');
const cartDropdown = document.getElementById('cartDropdown');
const userToggle = document.getElementById('userToggle');
const userDropdown = document.getElementById('userDropdown');
const closeCart = document.getElementById('closeCart');
const backToTop = document.getElementById('backToTop');
const productsGrid = document.getElementById('productsGrid');
const newArrivalsGrid = document.querySelector('.new-arrivals-grid');
const testimonialTrack = document.getElementById('testimonialTrack');
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');
const filterBtns = document.querySelectorAll('.filter-btn');
const countdownTimer = document.getElementById('countdownTimer');
const newsletterForm = document.getElementById('newsletterForm');
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');
const modalConfirm = document.getElementById('modalConfirm');
const modalMessage = document.getElementById('modalMessage');

// Preloader
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Back to top button
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Update active nav link
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Dark/Light mode toggle
themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    
    if (document.documentElement.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-mode');
    themeToggle.querySelector('i').classList.remove('fa-moon');
    themeToggle.querySelector('i').classList.add('fa-sun');
}

// Search toggle
searchToggle.addEventListener('click', () => {
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active')) {
        document.getElementById('searchInput').focus();
    }
});

// Close search when clicking outside
document.addEventListener('click', (e) => {
    if (!searchToggle.contains(e.target) && !searchBox.contains(e.target)) {
        searchBox.classList.remove('active');
    }
});

// Cart toggle
cartToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    cartDropdown.classList.toggle('active');
    userDropdown.classList.remove('active');
});

closeCart.addEventListener('click', () => {
    cartDropdown.classList.remove('active');
});

// User dropdown toggle
userToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle('active');
    cartDropdown.classList.remove('active');
});

// Close dropdowns when clicking outside
document.addEventListener('click', () => {
    cartDropdown.classList.remove('active');
    userDropdown.classList.remove('active');
});

// Prevent dropdown close when clicking inside
cartDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

userDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Back to top
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Product Data
const products = [
    {
        id: 1,
        name: "Nike Air Max 270",
        category: "nike",
        price: 3200000,
        originalPrice: 3800000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        rating: 4.8,
        ratingCount: 128,
        badge: "sale",
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 2,
        name: "Adidas Ultraboost 22",
        category: "adidas",
        price: 4200000,
        originalPrice: 4500000,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1025&q=80",
        rating: 4.9,
        ratingCount: 95,
        badge: "bestseller",
        sizes: [39, 40, 41, 42, 43, 44]
    },
    {
        id: 3,
        name: "Jordan 1 Retro High",
        category: "jordan",
        price: 4500000,
        originalPrice: 5000000,
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80",
        rating: 5.0,
        ratingCount: 210,
        badge: "new",
        sizes: [40, 41, 42, 43, 44]
    },
    {
        id: 4,
        name: "Converse Chuck 70",
        category: "converse",
        price: 1800000,
        originalPrice: 2200000,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=998&q=80",
        rating: 4.7,
        ratingCount: 156,
        badge: "sale",
        sizes: [37, 38, 39, 40, 41, 42]
    },
    {
        id: 5,
        name: "Nike Dunk Low",
        category: "nike",
        price: 2800000,
        originalPrice: 3200000,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
        rating: 4.6,
        ratingCount: 89,
        badge: null,
        sizes: [38, 39, 40, 41, 42]
    },
    {
        id: 6,
        name: "Adidas NMD R1",
        category: "adidas",
        price: 3500000,
        originalPrice: 4000000,
        image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1112&q=80",
        rating: 4.5,
        ratingCount: 72,
        badge: "sale",
        sizes: [39, 40, 41, 42, 43, 44]
    },
    {
        id: 7,
        name: "New Balance 990v5",
        category: "newbalance",
        price: 4800000,
        originalPrice: 5200000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1112&q=80",
        rating: 4.9,
        ratingCount: 134,
        badge: "new",
        sizes: [39, 40, 41, 42, 43]
    },
    {
        id: 8,
        name: "Puma RS-X",
        category: "puma",
        price: 2200000,
        originalPrice: 2800000,
        image: "https://images.unsplash.com/photo-1604671368394-97fc94b1ad0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1035&q=80",
        rating: 4.4,
        ratingCount: 67,
        badge: "sale",
        sizes: [38, 39, 40, 41, 42]
    }
];

const newArrivals = [
    {
        id: 9,
        name: "Nike Air Force 1 '07",
        category: "nike",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
        description: "Thiết kế cổ điển với chất liệu da cao cấp"
    },
    {
        id: 10,
        name: "Adidas Superstar",
        category: "adidas",
        price: 2100000,
        image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUTExIVFhUXGB0XGBgYGBgZGBgVFxcXFxcYFRUYHSggGBolGxUYITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0NFQ8PFysZFRktLS0rLS0tLS0tKy0tLS0tLS0tKy0tLS0tKysrNy0yNy0tLSstLS0rLS0tLi0tLS0tLf/AABEIAJkBSgMBIgACEQEDEQH/xAAcAAABBAMBAAAAAAAAAAAAAAAAAgQFBwEDBgj/xABIEAACAQIDAwgFCAcHBAMAAAABAgADEQQSIQUxQQYHIlFhcYGRExRSodEyQlRyk7HB8BYjU2KS0uEVJDNDorLxF0SCwjRzg//EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABoRAQEBAQEBAQAAAAAAAAAAAAABESExEgL/2gAMAwEAAhEDEQA/ALxhCEAhCEAhCEAhCEAhCEAhCEAhCEAhOV5Y8rxhGWkihqrDMb/JVb2BIGpJIOl+HnCbK5wa2jVqKuhO+kbVFF7XNNjZhx0INuuXBYsIy2dtWjWH6t7nipuGFxfVTrHsgIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQhAIQmuu9hAaYrbeGpv6OpiKKP7LVFDa7tCbx6jAgEEEHUEbiOwyhOe3CNTxqVRoK1Ia23vTJDEnicpTymzml5VVKVZaLuTSdwhUnQM5srL1HNoesd0ovmEISAhCEAhCEAhCEAjTau0qeHpNVqtZVHiTwCjiTutF7QxtOjSerVbKiKWY9QHYN/dKE5YcramNqF7laQP6tPZXdmPWx499t0sgZbc2y9atUrMelUa/cNyqOwKAPCR9LaDA3BMj69eNPWLmwBJ6h9/ZKixdi8qqZqq2LRqgGY5kJWpncAFyc3UDouUXJMs7Ym1xVF8LiVrjf6Krdaqj6/yrdrK3fPOlFquunG1v63jzCVqym91FjcWJBB6wRMX8b5xZXpeltZMwSp+qqHcr2F/qt8lvA37JITzivKIs6tik9OAADmIDELuPpQCb8Ltm006iLK5L7bpVbDB40hjr6tibNe/sMGG4nchIHVJb8zq+rEhOW2fy4wzVXw9ZhRqoxU3N6TFTY5KtgPA2O/faOK3LjZyuKZxlLMdNDmUd7qCq+Jmp1HQwiKVVWAZSGB3EG4PcRFwCEIQCEIQCEIQCEIQCEIQCEIQCEIQCEIQCEIQCQ1faobF+rKhOSmKjvfRMzWRbcWNie4SZkThMMA1SpazVWzMddQAFTfqOiBpwJMiuI569jmtgBWUdLDuHPX6NhkfXqF1Y/UlF4LFtTJZTY6EEcCGFjPWdagrqyOoZWBVgdxUixB8J5s5b8kamzq/ozdqLXNKodcy8Ve2gccfPsGkeieSu36WNw6VqbAkgZ1B1R7dJSOGu7rGsmJ5K2LtrEYJxUoVHXtXq6nXcwv1i0tTk5zzggLi6V/36Wh8abaHwI7owXDCQWyeWGBxFvRYlLn5rHI3gr2v4Xk7eQEIQgEITDEAXOggcNz01XXZdTJuL0w56lzg/7go8Z58fG3FgN0uDnQ5ycOaNXB4cLWzqUqVDrTAO/0ftt1NuBsdZTWGwjVdfkp18T3fGWBCszmygnrtbQd50vJTB4iihtlIHUeiSeOcnRvMDsmAVQZVAA/O+aalUEa6jtlRJVds01+abcNLacJE7QqPWdSjhANN5673AHGYGFPA5R1bwf/ABiGpEb18U/FT+BhEpkJ1mmr0elcqRxGk04XFNfQhuy4U/wnf4Xi9o1UqLkIKNvF9Ne48IDbEY96l87G19e08WPbeN3xLW6CkgbyOHbbeYpNmN85xbs+McYhQEIAGg0hXXc2HKdsJikD1T6CocrjXLruYKPnA21GttOMvfFcqMFTQVHxVFVbcS41tvnktK9tx7ZJYqo7HMztew0bd4MNPOB6r2XtjD4gZqFenVA35GDW7wDpH08g4PGV6FUVaLGlVU3DBrE+WjKeo75e/JbnYwtSgvrrehrg5WAV2RtP8RCoNlPUdxv3yYqx4RtgMfSrIKlKotRDuZSCPduPZHMgIQhAIQhAIQhAIQhAIQhAIQhAIQhA04msqgAkDMbC5tc9Q7ZpjLauBarWpNdciG5BvfN1jg193C1ri+6PbxAoRjt3YlDGUWoV0DIfAq3Bkb5rDrmf7WoZsnpqWb2fSU838Oa8erU69O/uvv3GUUNyn5qMbhiXwp9ZpdQAFZR2rufvXX90TgK9LKxWpTam43ggow71I+8T16GjHa2xcNiVy4ihTqjhnUEj6pOqnulHk9Mw+S4PeCPj+byZ2Xymx1D/AAq1RR1LUOX+C9vMS5dpcz2zKlzTFWgT+zqEj+GoGAHdacTys5scPg09IdosqnRVaiHqOepAtRb9ugA65A2wPOvtJPlMH+vSH3qBJihzx4v5+HonwdfvYyqvVa3ZbtPDuh6o3zqgHdrGC3K/PTUA0w9K/wBZiPwnF8pecHH7Q/V5stPilMFUP1ySS/cdOycuKdJd93PadPKKbFHcLAdkuI2JhlU5qhzt1cB4RVXGk6CMySYpVEDaCW+M2ooHfNOebcPSLsFXee/32/OogOFpuULheiuhOgFzwF9542G4RsXkoMYiUgULAm4UNlbK3QzlXyjJra62bMLaiWBzUcjGZlx1dba56C6re+RhWBRrFbOy5CLSSmJfm65vkpUmqYqmrVaqlWU2YJTJPRurkMHUo26627o425zT4SqCaDNQPAf4lP8Agc3HgRLCUWEbbQxiUqb1HOVKal3axbKii7aLqTa9rA7pVeduVnIrFYBWqPlaiCF9IjdG50AKN0l16rjtnMU7EdLcePDx6p2HLPlM2OrZjpSS60k3gLoC1yqt0goJDbpyr4QXupy92kI10NhnMCHuvVbW3VeShS2+POSnJfF4yoRSChVF2qNnRb9EZMyDKahzAgG3XHO3OT20MLrXw7ZfbH6xPGrTF1HawgcbtEBalhoCAQPPdNuDGa+hNrag6i/Zx4cY8xNOjVXpAjqYG4/iW484nB0ggsuoJvffeA42LtqvhKoenWdD+6bXHU6HRh33EvrkZzh4XFUM1arTo1U+WrsEBHtpmOoPVwPhfzxthDlDD5u/uM07GrlqqqDbNfqOmUnce6B6xwO3cLW0pYii56ldSfIG8kZ5UxGGYdIWuNbr0T5ag+UmeTfObjsMFGcVE4rUzMPA3uvhp2SYPSUJyXJznCwOKVf1opVCBdKhsM3FVc9Ftd3E9U6wGRWYQhAIQhAIQhAIQhAIQhArDlJzt4Oiv93zYioRcCzU0H1mYXPcB4iVFyi5cY7GXFWuQh/yqd6dPuKg3b/yJkZtClbL3D7pHTSM5RusPKTOxeU+Nwv/AMfFVaY9nNmT7N7r7pDCKvAtXY3PTXWwxOGp1Ot6TGm261yjZlY+InbbO52dmVAM1VqTezVpuLacXQMh17Z52BhAv/bvO9gKSkUC+IqcAqsiX/eqOBcX9kGU5yg5TVsXWatVa7HQAfJReCoOA++QcLQN7YpjNdyZhRNma0DGS2pmC0SWvvhAWDM3iJmAsGTuFw6pSOdQ2t2azKqEAfq3qKM976gDoswA1tGGzaKhTVckCxC2GvBS1zpoWtbeSeySmx9jVdoYhKFIm2oetkZhTQ3Kl72JUWAGbW5Otpm9E1zc8lmx+INatf0NMqWNgGdtfR9EoVcXSzS/sPRVFCqoUDcFFlAG4KOAjLYOyKWFopRorlppfKt2NszFnN3JOrEnU6XkgzWFzKrDvbv4DrlHc5vLFcU/q9Bg1BGDFxkYVagAyujqLiwZlI427Nel52uWTUF9TosVrVADUZS6lKdzlNKohFnutiOomUwaoEqVserH2w9k1sVVWjRF3bTMQ2RdDY1GUHKt9L24iRlMFmVRvYhRcgdJjYC50GpnoTm65HrgqN3UGu4/WEhSVuFzUcykhlDJe/bAneTOwaWEorTpLoL3YgB2JJN6hUDMRewJF7CSrkAXO6KnLcueVS4KiWBBrNdaSaE57NapUQupNEEWJF947JFcHztU8CGNOnRpjFtYu6aGkMoIFRabrdzmDAsGBHhKvAembWB0+abG265U3Ek8VjmqMXdiWYkklid+tgWJNhuAvoBG7PKjVTx6HR8o+tdT5WIPnH1L0HyksptqwUW7bulx5y0earkgFVcZVHTYXpD2abKf1mj2YOGtZhcETsdq8isBiLmphkze2l0qfaIQx8TGigshI0IYEbwbzlMZhalMnQ5b7/fqJc/K3m1w+HRq1PFvSVdStRQ5JtotJlKMzabiWOnGVV6w3+arf+QNuzpLf7oG7ZeGJRWN7kX6ja+klau1MTTpgLiagRDmVczABrEdHKRbfGWHroRodOw5h7tR4iGMoGohCsDfqN5R1HJfnaxeHstb+80/3jaoB2VLG/cwPeJe+ydp0sRTWrRdXVgDoQbXF7G2467p5Pwewql+mwy9l7kX3dk7fk3t+pga4qJfIdHT5rD7h2HgT1EyYPQsJX1PnUo/Ow9Uddip++0dUOdDBHetVe8IR/pcn3SYrt4TlaPOHs9v85h3o/4AyQo8rMC27E0x9Y5f91pBNQmnDYqnUF6bq461YMPMTdAIQhA8pbUw91U9ag+4SAdLTsKlL9TTuNQuU9hXokeYnPYqjrNojrQE3GnMZIGuZi8kxlgYmQYZZm0DF5hjMkQywCZEyqxWWQJjjBYYu1gCbC9gCSdQLC265IF9wvfhNOWZAgS+IuclCm2dnZUVej84hVU1Pkt0soVt4F9QNJfHN7yRTA4dQyj0zgNVYqmcEhSaWdScyKw6zOS5oeS5I/tCtq7grRHRK5RdGL08vQIKDLYjS3XLaUAbpJFKvOU5f8raeBw5bMPSsCKShlD5jmX0no2+UiEg7iPKTu1doU6FJ6tVstNFzO3SOVd1xkBN79Xfwnmjlfyjq4/ENWqEhd1OnmZkprZQcmYC2YqGOg1PZKIzE4pqjvUcgvUYu5AAu7G7HKAALk8JqLRIndc2HI04ysK1VP7tTPzlDJWcWBpHpAg2YG9iNIR1vNByNKD1yupV2BFJDmV0Xpo7VKbrY36JXfLZAmuimUAfkWFrDshXrBRckADUkkAAcSSToBvMKa7b2pTw9F61VstNBd2ylrXIAGVQW1LDcJ5z5S8oamNrGtUGXSyU82YUlsLqjWGhIv49kl+cnlccZX9FTJ9BRYgEhQz1BdHfMjFXQ2BH/E4xjfSEra5HkdJ3HNnyUOLqitUVhQpkG9nGd9bBHAtdWykjqnMcl9iPjMSlBLa9JtQCKYIzlSd7AHQT0hye2PSwtFKVJQFUAXsFLnKoNSoFABdsuptAkqa2H593ZEV6wUakDjckAAC1zc9V4tmsL/dr7hKp51uV1icFSbU//IIJ0BXSiyOlirK4YlSN3bIIzllyj9aq2UkUUNkXUZm+c7rmKlr5rEcD2zl6wUyMqYw9c0HEnrmg6xGyaTagWbrGh90hMZ6Sk2pzdrbxf98WI85KJiu2bK4WquU7+EBl/a9dBZlqL26MPDTq7Zuw23lYZXZWv13U27hce+Gy0Utkcm/yCbm916Sa8Ra4tfhuito7J37m37xx4aixsOq8B9ga4qKMzqXF9xUnKOLW8u+b2osBv97Cw87E6fnWcxs4KlQstxl0tfeTqOGl7Ed6jXWSRxbNfpdmnl8o8N51gSB1NibHgCAeNxu3k9V+BmCbG1he/wA3Q9XXwNhqZGnFdZvfXUk3tp3TTUxTaC5PjYHUXvx0184E1R2i1Mh6dR0YcQSGHUBc394Bv2id9yQ50mV1o40hkJsK1ukvAekA0I7d/XKg9P1HUcQPrE67+IuJqStrbwI7d3joP+AYHsFWBFxqDMzhOZza7V8AEdrtRYoCTcmmRmQnwJUdieM7uYVQG39n+jrYql+zxFT+GofTp/pqjynH42lrJvlp6wcVXYhkLVGJAzDibd+lvCctUR76lvMzaEVFmu0UwP8Az/WIFS3swC0LQ9L9X3TPp+1fIfdALTFpn1odae74wFcfueQgFoZZkVV9lD4TGceysgDpr5xc13HsjzPxiswtbLbzH3QFgTqeb/kp69XtUU+r0xeqekMw06Cuo0bpA232BnIi3b5zqtgcu8Tg6Qo0EoKgOYkoxZm3ZnOcXa1h4AcIHoyktvu8Buine33Dv4SiqfO7j9Lphz19Bx/7w2jztYqpTZBSpoWUrnBY6EWNkOm69jc285MXTnne5Velqep0iclJv1h6ak1RmDIelZqY6J3bxK0IgD1m3hf8ZspqOLDd3a9t5USPJnYj4zEpQQbzmc3UFaQZRUYZjYkA7p6U2BsunhqKUqYAVFABAUFyFVTUfKAC5tqZVHNxyi2fgqFnd/TOS1U5QwGUkKKZChspUi4PEGWFhuXWz33YlR9cMnvYAQOnLWlTc73LQopwdB+m1/TMrISi2Kvh6iFT8oEG4PDq39Fyw5eUKFBmo1KdaqR0KatcMCQC+ZAcpXUjdqO6ee8TXd2L1HZ3bVmcksxta7MdSbCFKzzfhMO9VxTpIzuxsqqLsxtewA7oyzS7uaLkYKdNcZWQekcA0gwRwqEKyVkZSSpIYi2hhHV8geSi4Ghkveo9jVbpgMQSUsrHo2VrGw1tOrvEqLbpGcods0sLRerVdVVR845c5IbLTRvbJWFQvOHytGBw+dbGsxy0QVuA/Su1Vc6nIQCARfr10nnStXZiSWZid5Ylie9mJJ8Y95T8oamNxD4ioTc3VAQl6dLMWSndFGbLfedZFF4QsVTFekmgtMZ4DjPMriSI2LzVUaUSZxguWG9h/qXVT/u84vEbTJ3GQtJzFg6wNpqkMSPnb+8HMPeLeJjinVuPH/g27o0bdNlNuH533/EQN+c+drdVwLbvEfkzW56u/wAN39Yog7/fu79TE5h39wJ9+73wBjx7z5/KHlMKpvbj7/zrvud0Aer33J8l+McUcMx3iw/f0H8C7/EwLU5jMblr1Keb/ETruM6G47zlZu7jqZdcormdYLjVWmSSVZXdraqFJyUwPkjMFOmm/Uy9ZmqojnZ2apx1VnJNwhHSbRco037r385XVbZ9PqPmZbXPGlsUp66SnxDP8JVuIOssQwODT2Yn1dPZE3MYgyjX6BPZHkJj0C+yPIRZMICPQr7I8hD0C+yPIRQMLwEHDp7I8pj1ZPZE2XmAYCPVU9kTAwydXvPxmy8LwEerL2+Zh6D95vOLBhIECl+83mPhD0R9tvd8Iu8LwEZG9vzAhZ/3T5iLvMhoCA7jXL4hvj4zIxJHBx74u8CYGTjrC5bj84H8R+fKZ9fB35DMA/kRBUHeB4iA9wWMWm6uqLmUhlOhAYHQ2NxvG4zs8Hzq45PnI31qaW03fJyndK8bDr7I/PZA4cdbDuNvwgWxhueTEfPpUT3K4P8AvInO8tuVb7RyAt6FF30w7srsTmzOpABI4Hh5W4oUj7R++YyN7fmv4gwHJ2ceDrM/2a/Wvn+fyI1Af9z/AFXgS/sg9zAaeMBydnuOqIOCbqmr0j+yf4hFembqaANhHtfIZgYR+qBxDey/Vu/rEmuT81z4f1lGRgHvugmGPH8PjumDWPstEh29k+JEBx6sPaA7/wCl5q9XIOhG63Hs7jwmMzezbxEwC/Cw/PXwgLFMD/gfebmKFReon3xCKeIXyv8AfMj8/wDAgbVxJGgAH3+Qi0Vm+Ub9jWIv9Uaec1Kbf0jikpPDzgWFzRkLtClrclXGv1GNhbQbuEvqUxzTcla5r08W6lKSXKkixqEqVGQH5ut77jwvwueZqqc55m/vKf8A0r/vqSqq51l387HJetiGp16Cs7BcjKADoCWBHG/SI3dUp3G7DxKHp0ai/WRh7yJYiJeIMcNhXHD7og4Vur3j4yhveF5v9Tbq94h6m/V74Ggwm/1N+r3zIwT9kBveEcDBP2ecycC3ZAbQjn1BuyA2e/Z+fCA2AhaOhs9use/4RQ2e3WPf8IDOAEejZx6xD+zT7Q8pAyMzHv8AZp9oeUP7NPtCAy/O+EeHZzdY9/wiTs9+se+A2EI4OBfq98ScI/V7xKNMAZt9Xf2T5THoW9k+RgarzIiih6jDL3QMXmLzJhAysPOYtM2gBHfM2/PwmFU9X58JsGHY7lbyMDXMGOk2fVO5D7h98309i1jwA72H4XgR1oSdo8m3PyqijuufhJLCclaPz6jt9UBfvvA5DLHuztk1q5tSpPUO7oqSB3tuXxMsnZOwsNTsVwgc9bq1T3NcDwE63DGuQAKD24DIQPugcPyf5p69SzYitSoD2QRUqd1lOUHtzGWZyd5vcBhbMKfpXGuerZ7H91bZR32v2xNDB1z/AJRHeQPxkhh9l1eJy+PwkVPwmnD0yosWvN0yCJKCKhA0Pg6Z3qp7wDG77Gw530aZ70U/hH8IEU3JzCHfhqH2VP8Alms8lsF9Ew/2NP8AlkzCBCfopgvomH+yp/yw/RTBfRMP9lT/AJZNwgQn6K4L6Jh/sqf8sz+i2D+iYf7Kn/LJqECG/RjCfRaH2VP+WZHJrC/RqH2SfyyYhAiP0cwv0ah9knwh+juF+j0fs0+El4QIj9HML9GofZJ8Jg8msJ9GofZJ8JMQgQp5LYP6LQ+yp/yxB5JYL6JQ+yT4SdhAgDyOwP0Sj/AvwiDyJwH0Wl/DOihA5puQmzz/ANrT/wBXxmtub7Zx/wC2X+J/5p1MIHJHm52b9H/11P5og82uzf2B+0qfzTsIQONPNls79k32lT4xP/TDZ37N/tH+M7SEDiv+l+zv2b/aN8Yf9L9m/s3+0b4ztYQOMHNhs39k/wBo/wAYtebXZo/yD9pU/mnYQgcqnN5s0f8Abjxeof8A2m9OQ2zxuwqeJY/eZ0cIEGnJHAjdhaXioP3xxT5O4QbsNRH/AOafCSkIDOnsugN1KmO5FH4TeuHUblA8JthAxlELTMIBCEIBCEIH/9k=",
        description: "Mũi giày vỏ sò đặc trưng, phong cách streetwear"
    },
    {
        id: 11,
        name: "Jordan 4 Retro",
        category: "jordan",
        price: 5200000,
        image: "https://images.unsplash.com/photo-1610906570945-8d54b5f59acc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
        description: "Phiên bản giới hạn, chất liệu da cao cấp"
    }
];

const testimonials = [
    {
        name: "Nguyễn Văn A",
        role: "Khách hàng thân thiết",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
        comment: "Sản phẩm chính hãng, chất lượng tốt. Dịch vụ giao hàng nhanh chóng, nhân viên tư vấn nhiệt tình. Tôi đã mua nhiều đôi tại SneakerHub và luôn hài lòng."
    },
    {
        name: "Trần Thị B",
        role: "Fashion Blogger",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 5,
        comment: "Là một người đam mê sneaker, tôi đánh giá cao chất lượng sản phẩm tại SneakerHub. Đa dạng mẫu mã, luôn cập nhật những mẫu mới nhất từ các thương hiệu lớn."
    },
    {
        name: "Lê Minh C",
        role: "Khách hàng mới",
        avatar: "https://randomuser.me/api/portraits/men/67.jpg",
        rating: 4,
        comment: "Lần đầu mua hàng tại SneakerHub, tôi khá ấn tượng với dịch vụ. Giày đúng như mô tả, vừa chân. Chỉ duy nhất thời gian giao hàng hơi lâu hơn dự kiến một chút."
    },
    {
        name: "Phạm Thị D",
        role: "Sneaker Collector",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        rating: 5,
        comment: "Tôi sưu tập sneaker đã nhiều năm và SneakerHub là một trong những cửa hàng đáng tin cậy nhất. Sản phẩm luôn có hộp nguyên seal, tem chính hãng đầy đủ."
    }
];

const cartItems = [
    {
        id: 1,
        name: "Nike Air Max 270",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        price: 3200000,
        quantity: 1,
        size: 42
    },
    {
        id: 3,
        name: "Jordan 1 Retro High",
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80",
        price: 4500000,
        quantity: 1,
        size: 43
    }
];

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(amount);
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Render products
function renderProducts(filter = 'all') {
    productsGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        
        const badgeHTML = product.badge 
            ? `<span class="product-badge ${product.badge}">${product.badge === 'sale' ? 'Giảm giá' : product.badge === 'new' ? 'Mới' : 'Bán chạy'}</span>` 
            : '';
        
        const originalPriceHTML = product.originalPrice 
            ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` 
            : '';
        
        const sizesHTML = product.sizes.map(size => 
            `<button class="size-btn" data-size="${size}">${size}</button>`
        ).join('');
        
        productCard.innerHTML = `
            ${badgeHTML}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-actions">
                    <button class="action-btn add-to-wishlist" data-id="${product.id}">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="action-btn quick-view" data-id="${product.id}">
                        <i class="far fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category.toUpperCase()}</p>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${generateStarRating(product.rating)}</div>
                    <span class="rating-count">(${product.ratingCount})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    ${originalPriceHTML}
                </div>
                <div class="product-sizes">
                    ${sizesHTML}
                </div>
                <button class="btn btn-primary btn-block add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Thêm vào giỏ
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to newly created elements
    addProductEventListeners();
}

// Render new arrivals
function renderNewArrivals() {
    newArrivalsGrid.innerHTML = '';
    
    newArrivals.forEach(product => {
        const arrivalCard = document.createElement('div');
        arrivalCard.className = 'product-card';
        
        arrivalCard.innerHTML = `
            <div class="product-badge new">Mới</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <p class="product-category">${product.category.toUpperCase()}</p>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                </div>
                <button class="btn btn-primary btn-block add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Mua ngay
                </button>
            </div>
        `;
        
        newArrivalsGrid.appendChild(arrivalCard);
    });
}

// Render testimonials
let currentTestimonial = 0;
function renderTestimonials() {
    testimonialTrack.innerHTML = '';
    testimonialTrack.style.width = `${testimonials.length * 100}%`;
    
    testimonials.forEach(testimonial => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        
        testimonialCard.innerHTML = `
            <div class="testimonial-header">
                <img src="${testimonial.avatar}" alt="${testimonial.name}" class="testimonial-avatar">
                <div class="testimonial-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
            <div class="testimonial-rating">
                ${generateStarRating(testimonial.rating)}
            </div>
            <p class="testimonial-comment">"${testimonial.comment}"</p>
        `;
        
        testimonialTrack.appendChild(testimonialCard);
    });
    
    updateTestimonialPosition();
}

function updateTestimonialPosition() {
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
}

// Render cart items
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    let total = 0;
    
    cartItems.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p>Size: ${item.size}</p>
                <p class="cart-item-price">${formatCurrency(item.price)}</p>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    cartCount.textContent = cartItems.length;
    cartTotal.textContent = formatCurrency(total);
}

// Add event listeners to product buttons
function addProductEventListeners() {
    // Size buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.parentElement.querySelectorAll('.size-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = [...products, ...newArrivals].find(p => p.id === productId);
            
            if (product) {
                // In a real app, you would check if product already exists in cart
                // and update quantity instead of adding duplicate
                cartItems.push({
                    id: product.id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    quantity: 1,
                    size: 42 // Default size
                });
                
                renderCartItems();
                showModal('Sản phẩm đã được thêm vào giỏ hàng!');
            }
        });
    });
    
    // Add to wishlist buttons
    document.querySelectorAll('.add-to-wishlist').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showModal('Đã thêm vào danh sách yêu thích!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showModal('Đã xóa khỏi danh sách yêu thích!');
            }
        });
    });
    
    // Quick view buttons
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const product = [...products, ...newArrivals].find(p => p.id === parseInt(productId));
            
            if (product) {
                showModal(`Xem nhanh: ${product.name}<br>Giá: ${formatCurrency(product.price)}`);
            }
        });
    });
}

// Product filter
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Update active filter button
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Filter products
        const filter = this.getAttribute('data-filter');
        renderProducts(filter);
    });
});

// Testimonial slider navigation
prevTestimonial.addEventListener('click', () => {
    currentTestimonial = currentTestimonial > 0 ? currentTestimonial - 1 : testimonials.length - 1;
    updateTestimonialPosition();
});

nextTestimonial.addEventListener('click', () => {
    currentTestimonial = currentTestimonial < testimonials.length - 1 ? currentTestimonial + 1 : 0;
    updateTestimonialPosition();
});

// Auto slide testimonials
setInterval(() => {
    currentTestimonial = currentTestimonial < testimonials.length - 1 ? currentTestimonial + 1 : 0;
    updateTestimonialPosition();
}, 5000);

// Countdown timer
function updateCountdown() {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 12); // 12 days from now
    
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Newsletter form
newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('newsletterEmail').value;
    const agree = document.getElementById('newsletterAgree').checked;
    
    if (!agree) {
        showModal('Vui lòng đồng ý với điều khoản để đăng ký nhận tin!');
        return;
    }
    
    // In a real app, you would send this data to a server
    console.log('Newsletter subscription:', email);
    
    showModal('Cảm ơn bạn đã đăng ký nhận tin! Chúng tôi sẽ gửi thông tin khuyến mãi đến email của bạn.');
    this.reset();
});

// Contact form
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // In a real app, you would send this data to a server
    console.log('Contact form submitted:', { name, email, subject, message });
    
    showModal('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.');
    this.reset();
});

// Show modal
function showModal(message) {
    modalMessage.innerHTML = message;
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
closeModal.addEventListener('click', () => {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modalConfirm.addEventListener('click', () => {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    
    // In a real app, you would filter products based on search term
    // and display results in a dropdown
    console.log('Searching for:', searchTerm);
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Render initial content
    renderProducts();
    renderNewArrivals();
    renderTestimonials();
    renderCartItems();
    
    // Start countdown timer
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.product-card, .brand-card, .info-card').forEach(el => {
        observer.observe(el);
    });
});

// Cart item removal
document.addEventListener('click', function(e) {
    if (e.target.closest('.cart-item-remove')) {
        const itemId = parseInt(e.target.closest('.cart-item-remove').getAttribute('data-id'));
        const itemIndex = cartItems.findIndex(item => item.id === itemId);
        
        if (itemIndex > -1) {
            cartItems.splice(itemIndex, 1);
            renderCartItems();
            showModal('Đã xóa sản phẩm khỏi giỏ hàng!');
        }
    }
});