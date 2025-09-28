// eco-points.js
const EcoPoints = {
    // Get current points from localStorage or use default
    getPoints: function() {
        const points = localStorage.getItem('ecolearn-points');
        return points ? parseInt(points) : 250; // Default starting points
    },
    
    // Update points in localStorage and return new value
    setPoints: function(newPoints) {
        localStorage.setItem('ecolearn-points', newPoints);
        return newPoints;
    },
    
    // Add points and update UI
    addPoints: function(amount) {
        const current = this.getPoints();
        const newTotal = current + amount;
        this.setPoints(newTotal);
        this.updateUI();
        return newTotal;
    },
    
    // Subtract points and update UI
    usePoints: function(amount) {
        const current = this.getPoints();
        if (current >= amount) {
            const newTotal = current - amount;
            this.setPoints(newTotal);
            this.updateUI();
            return true;
        }
        return false;
    },
    
    // Update any UI elements showing points
    updateUI: function() {
        const pointsElements = document.querySelectorAll('.user-points, #user-points');
        const currentPoints = this.getPoints();
        pointsElements.forEach(el => {
            el.textContent = currentPoints;
        });
    },
    
    // Initialize on page load
    init: function() {
        // Update UI when page loads
        document.addEventListener('DOMContentLoaded', () => {
            this.updateUI();
        });
    }
};

// Initialize the points system
EcoPoints.init();