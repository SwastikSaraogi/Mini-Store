document.addEventListener('DOMContentLoaded', () => {
    // State
    let quantity = 1;
    const basePrice = 299;
    
    // Elements
    const qtyDisplay = document.getElementById('quantity');
    const increaseBtn = document.getElementById('increaseQty');
    const decreaseBtn = document.getElementById('decreaseQty');
    const addToCartBtn = document.getElementById('addToCart');
    const priceDisplay = document.getElementById('productPrice');
    const toast = document.getElementById('toast');
    const productImg = document.getElementById('productImage');
    const thumbs = document.querySelectorAll('.thumb');

    // Functions
    const updatePrice = () => {
        // Optional: Update price based on quantity if desired, 
        // usually e-commerce keeps unit price static and updates total in cart.
        // For this demo, we'll keep the unit price static interaction focused on quantity.
    };

    const updateQuantity = (change) => {
        const newQty = quantity + change;
        if (newQty >= 1 && newQty <= 10) {
            quantity = newQty;
            qtyDisplay.textContent = quantity;
            
            // Tiny animation for the number
            qtyDisplay.style.transform = 'scale(1.2)';
            setTimeout(() => {
                qtyDisplay.style.transform = 'scale(1)';
            }, 150);
        }
    };

    const showToast = () => {
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    };

    // Event Listeners
    increaseBtn.addEventListener('click', () => updateQuantity(1));
    decreaseBtn.addEventListener('click', () => updateQuantity(-1));

    addToCartBtn.addEventListener('click', () => {
        // Animate button
        addToCartBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Adding...';
        
        setTimeout(() => {
            addToCartBtn.innerHTML = '<span>Add to Cart</span><i class="ri-shopping-bag-3-line"></i>';
            showToast();
        }, 800);
    });

    // Thumbnail interactions
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Remove active class from all
            thumbs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            this.classList.add('active');
            
            // Simulate color change (animate image)
            productImg.style.opacity = '0';
            productImg.style.transform = 'scale(0.9) rotate(5deg)';
            
            setTimeout(() => {
                productImg.style.opacity = '1';
                productImg.style.transform = 'scale(1) rotate(0deg)';
                // In a real app, you'd change src here based on color
            }, 300);
        });
    });
});
