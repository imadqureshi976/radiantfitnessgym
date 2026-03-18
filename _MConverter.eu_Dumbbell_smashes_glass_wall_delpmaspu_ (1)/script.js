// Fast Video Intro Animation
const introVideo = document.getElementById('intro-video');
const loadingBar = document.getElementById('loading-bar');
const introOverlay = document.getElementById('intro-overlay');
const introContent = document.getElementById('intro-content');

function startIntroSequence() {
    if (introVideo) {
        introVideo.style.transition = "opacity 0.5s ease";
        introVideo.style.opacity = "0";
    }

    setTimeout(() => {
        introContent.classList.add('show');
    }, 200);

    setTimeout(() => {
        if (introOverlay) {
            introOverlay.style.opacity = "0";
            setTimeout(() => {
                introOverlay.style.display = "none";
            }, 500);
        }
    }, 1200); 
}

// Start sequence when the window loads
window.addEventListener('load', () => {
    // Quickly simulate loading bar completion
    if (loadingBar) {
        loadingBar.style.width = "100%";
        loadingBar.style.transition = "width 0.5s ease";
    }
    
    // Hide progress wrapper shortly after
    setTimeout(() => {
        const loadingProgress = document.querySelector('.loading-progress');
        if (loadingProgress) {
            loadingProgress.style.display = 'none';
        }
    }, 500);

    // If video exists, add event listener for when it ends to jump to website
    if (introVideo) {
        introVideo.addEventListener('ended', startIntroSequence);
        
        // Failsafe: if video is short, let it play out. If for some reason video fails
        // to autoplay, jump straight to the site logic immediately!
        introVideo.play().catch(() => {
            startIntroSequence();
        });
    } else {
        startIntroSequence();
    }
});


// Navigation & Scroll Effects
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
    // Reveal Sticky Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll Progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scroll for anchor tags
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// Fitness Calculators Logic
const calcCalorieBtn = document.getElementById('calc-calorie-btn');
const calResultWrapper = document.getElementById('cal-result-wrapper');

if (calcCalorieBtn) {
    calcCalorieBtn.addEventListener('click', () => {
        const age = parseInt(document.getElementById('cal-age').value);
        const gender = document.getElementById('cal-gender').value;
        const weight = parseFloat(document.getElementById('cal-weight').value);
        const height = parseFloat(document.getElementById('cal-height').value);
        const activity = parseFloat(document.getElementById('cal-activity').value);

        if (isNaN(age) || isNaN(weight) || isNaN(height) || age <= 0 || weight <= 0 || height <= 0) {
            alert("Please enter valid age, weight, and height.");
            return;
        }

        // BMR Calculation (Mifflin-St Jeor Equation)
        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        bmr += (gender === 'male') ? 5 : -161;

        const dailyCalories = Math.round(bmr * activity);
        
        document.getElementById('cal-maint').textContent = dailyCalories;
        document.getElementById('cal-loss').textContent = Math.round(dailyCalories - 500);
        document.getElementById('cal-gain').textContent = Math.round(dailyCalories + 300);

        calResultWrapper.classList.add('active');
    });
}

const calcProteinBtn = document.getElementById('calc-protein-btn');
const proResultWrapper = document.getElementById('pro-result-wrapper');

if (calcProteinBtn) {
    calcProteinBtn.addEventListener('click', () => {
        const weight = parseFloat(document.getElementById('pro-weight').value);

        if (isNaN(weight) || weight <= 0) {
            alert("Please enter a valid body weight.");
            return;
        }

        document.getElementById('pro-loss').textContent = Math.round(weight * 2.0);
        document.getElementById('pro-maint').textContent = Math.round(weight * 1.6);
        document.getElementById('pro-gain').textContent = Math.round(weight * 2.2);

        proResultWrapper.classList.add('active');
    });
}

// AI Workout Generator Logic
const generateWorkoutBtn = document.getElementById('generate-workout-btn');
const workoutResultWrapper = document.getElementById('workout-result-wrapper');
const workoutOutput = document.getElementById('workout-plan-output');

if (generateWorkoutBtn) {
    generateWorkoutBtn.addEventListener('click', () => {
        const goal = document.getElementById('work-goal').value;
        const exp = document.getElementById('work-exp').value;

        // Structured workout generation logic
        let routineHtml = `
            <h3>Your Personalized Weekly Routine</h3>
            <div class="workout-guidance">
                <h4><i class="fas fa-info-circle"></i> Training Guidelines</h4>
                <ul>
                    <li><strong>Warm-up:</strong> 5–10 minutes of light cardio before starting.</li>
                    <li><strong>Cool-down:</strong> Stretch for 5 minutes after your workout.</li>
                    <li><strong>Rest:</strong> Take at least 1-2 rest days per week to recover.</li>
                </ul>
            </div>
            <div class="workout-schedule-grid">
        `;

        function createDayCard(dayName, exercises) {
            let card = `<div class="workout-day-card">
                            <h4 class="day-title">${dayName}</h4>`;
            if (exercises.length === 0) {
                 card += `<div class="exercise-item"><h5>Active Recovery / Rest</h5></div>`;
            } else {
                 exercises.forEach(ex => {
                     card += `
                     <div class="exercise-item">
                         <h5>${ex.name}</h5>
                         <div class="exercise-details">
                             <span>Sets: ${ex.sets}</span> 
                             <span>Reps: ${ex.reps}</span> 
                             <span>Rest: ${ex.rest}</span>
                         </div>
                     </div>`;
                 });
            }
            card += `</div>`;
            return card;
        }

        let plan = [];
        if (exp === 'beginner') {
            const fullBody = [
                {name: "Machine Chest Press", sets: 3, reps: "10-12", rest: "60-90 seconds"},
                {name: "Lat Pulldown", sets: 3, reps: "10-12", rest: "60-90 seconds"},
                {name: "Leg Press", sets: 3, reps: "10-12", rest: "60-90 seconds"},
                {name: "Dumbbell Shoulder Press", sets: 3, reps: "10-12", rest: "60-90 seconds"}
            ];
            plan = [
                {day: "Day 1 - Full Body Basic", exs: fullBody},
                {day: "Day 2 - Rest / Light Cardio", exs: []},
                {day: "Day 3 - Full Body Basic", exs: fullBody},
                {day: "Day 4 - Rest", exs: []},
                {day: "Day 5 - Full Body Basic", exs: fullBody},
                {day: goal==='weight_loss' ? "Day 6 - Cardio (30 mins)" : "Day 6 - Rest", exs: []},
                {day: "Day 7 - Rest", exs: []}
            ];
        } else if (exp === 'intermediate') {
            const push = [
                {name: "Bench Press", sets: 4, reps: "8-10", rest: "90 seconds"},
                {name: "Incline Dumbbell Press", sets: 3, reps: "10-12", rest: "90 seconds"},
                {name: "Overhead Press", sets: 3, reps: "10-12", rest: "90 seconds"},
                {name: "Tricep Pushdown", sets: 3, reps: "12-15", rest: "60 seconds"}
            ];
            const pull = [
                {name: "Barbell Row", sets: 4, reps: "8-10", rest: "90 seconds"},
                {name: "Lat Pulldown", sets: 3, reps: "10-12", rest: "90 seconds"},
                {name: "Face Pulls", sets: 3, reps: "12-15", rest: "60 seconds"},
                {name: "Bicep Curls", sets: 3, reps: "12-15", rest: "60 seconds"}
            ];
            const legs = [
                {name: "Squats", sets: 4, reps: "8-10", rest: "120 seconds"},
                {name: "Leg Press", sets: 3, reps: "10-12", rest: "90 seconds"},
                {name: "Leg Extensions", sets: 3, reps: "12-15", rest: "60 seconds"},
                {name: "Calf Raises", sets: 4, reps: "15-20", rest: "60 seconds"}
            ];
            plan = [
                {day: "Day 1 - Push (Chest, Shoulders, Triceps)", exs: push},
                {day: "Day 2 - Pull (Back, Biceps)", exs: pull},
                {day: "Day 3 - Legs", exs: legs},
                {day: "Day 4 - Rest", exs: []},
                {day: "Day 5 - Upper Body", exs: [...push.slice(0,2), ...pull.slice(0,2)]},
                {day: "Day 6 - Lower Body", exs: legs},
                {day: goal==='weight_loss' ? "Day 7 - HIIT Cardio (20 mins)" : "Day 7 - Rest", exs: []}
            ];
        } else {
             const chestTri = [
                {name: "Flat Barbell Bench Press", sets: 4, reps: "6-8", rest: "120 seconds"},
                {name: "Incline Dumbbell Press", sets: 4, reps: "8-10", rest: "90 seconds"},
                {name: "Cable Crossovers", sets: 3, reps: "12-15", rest: "60 seconds"},
                {name: "Skull Crushers", sets: 4, reps: "10-12", rest: "90 seconds"}
            ];
            const backBi = [
                {name: "Deadlifts", sets: 4, reps: "5-8", rest: "120 seconds"},
                {name: "Pull-Ups", sets: 4, reps: "8-10", rest: "90 seconds"},
                {name: "Seated Cable Row", sets: 4, reps: "10-12", rest: "90 seconds"},
                {name: "Barbell Curls", sets: 4, reps: "10-12", rest: "90 seconds"}
            ];
            const legs = [
                {name: "Barbell Squats", sets: 5, reps: "5-8", rest: "120 seconds"},
                {name: "Romanian Deadlifts", sets: 4, reps: "8-10", rest: "90 seconds"},
                {name: "Leg Press", sets: 4, reps: "10-12", rest: "90 seconds"},
                {name: "Standing Calf Raises", sets: 5, reps: "15-20", rest: "60 seconds"}
            ];
            const shoulders = [
                {name: "Overhead Press", sets: 4, reps: "6-8", rest: "120 seconds"},
                {name: "Lateral Raises", sets: 4, reps: "12-15", rest: "60 seconds"},
                {name: "Front Raises", sets: 3, reps: "12-15", rest: "60 seconds"},
                {name: "Reverse Pec Deck", sets: 4, reps: "12-15", rest: "60 seconds"}
            ];
            const fullCardio = [
                {name: "HIIT Cardio", sets: 1, reps: "20 mins", rest: "N/A"},
                {name: "Push-Ups", sets: 3, reps: "Failure", rest: "60 seconds"},
                {name: "Pull-Ups", sets: 3, reps: "Failure", rest: "60 seconds"},
                {name: "Plank", sets: 3, reps: "60s hold", rest: "60 seconds"}
            ];
            plan = [
                {day: "Day 1 - Chest & Triceps", exs: chestTri},
                {day: "Day 2 - Back & Biceps", exs: backBi},
                {day: "Day 3 - Legs", exs: legs},
                {day: "Day 4 - Shoulders", exs: shoulders},
                {day: "Day 5 - Full Body / Cardio", exs: fullCardio},
                {day: goal==='weight_loss' ? "Day 6 - Steady State Cardio (30 mins)" : "Day 6 - Active Recovery", exs: []},
                {day: "Day 7 - Rest", exs: []}
            ];
        }

        plan.forEach(d => {
            routineHtml += createDayCard(d.day, d.exs);
        });
        
        routineHtml += "</div>";
        workoutOutput.innerHTML = routineHtml;
        workoutResultWrapper.classList.add('active');
    });
}

// AI Diet Generator Logic
const generateDietBtn = document.getElementById('generate-diet-btn');
const dietResultWrapper = document.getElementById('diet-result-wrapper');
const dietOutput = document.getElementById('diet-plan-output');

if (generateDietBtn) {
    generateDietBtn.addEventListener('click', () => {
        const pref = document.getElementById('diet-pref').value;
        const goal = document.getElementById('diet-goal').value;

        let dietHtml = "<h3>Your Daily Meal Plan</h3><ul>";

        if (pref === 'veg') {
            if (goal === 'weight_loss') {
                dietHtml += "<li><strong>Breakfast:</strong> Oats with Almond Milk, Chia Seeds & Berries</li>";
                dietHtml += "<li><strong>Lunch:</strong> Quinoa Salad with Tofu, Spinach, and Olive Oil Dressing</li>";
                dietHtml += "<li><strong>Snack:</strong> Handful of Mixed Nuts & Green Tea</li>";
                dietHtml += "<li><strong>Dinner:</strong> Lentil Soup (Dal) with Steamed Broccoli</li>";
            } else if (goal === 'muscle_gain') {
                dietHtml += "<li><strong>Breakfast:</strong> Paneer Paratha (light oil) with Greek Yogurt</li>";
                dietHtml += "<li><strong>Lunch:</strong> Soya Chunk Curry with Brown Rice and Salad</li>";
                dietHtml += "<li><strong>Snack:</strong> Whey Protein Shake & Banana</li>";
                dietHtml += "<li><strong>Dinner:</strong> Cottage Cheese (Paneer) Stir-Fry with Mixed Veggies</li>";
            } else {
                dietHtml += "<li><strong>Breakfast:</strong> Poha with Peanuts & Fresh Fruits</li>";
                dietHtml += "<li><strong>Lunch:</strong> Mixed Dal, Rice, Veg Sabzi, and Raita</li>";
                dietHtml += "<li><strong>Snack:</strong> Roasted Chana</li>";
                dietHtml += "<li><strong>Dinner:</strong> 2 Chapati with Veg Curry and Salad</li>";
            }
        } else {
            if (goal === 'weight_loss') {
                dietHtml += "<li><strong>Breakfast:</strong> 3 Scrambled Egg Whites + 1 Whole Egg with Spinach</li>";
                dietHtml += "<li><strong>Lunch:</strong> Grilled Chicken Breast with Asparagus</li>";
                dietHtml += "<li><strong>Snack:</strong> Apple with 1 Tbsp Peanut Butter</li>";
                dietHtml += "<li><strong>Dinner:</strong> Baked Fish (Tilapia/Salmon) with Zucchini</li>";
            } else if (goal === 'muscle_gain') {
                dietHtml += "<li><strong>Breakfast:</strong> 4 Whole Eggs Omelette with Oatmeal</li>";
                dietHtml += "<li><strong>Lunch:</strong> Chicken Thighs with Sweet Potato & Broccoli</li>";
                dietHtml += "<li><strong>Snack:</strong> Protein Shake with Milk & Peanut Butter</li>";
                dietHtml += "<li><strong>Dinner:</strong> Grilled Minced Beef/Chicken with Rice</li>";
            } else {
                dietHtml += "<li><strong>Breakfast:</strong> 2 Eggs (any style) with Whole Wheat Toast</li>";
                dietHtml += "<li><strong>Lunch:</strong> Chicken Curry with Rice & Side Salad</li>";
                dietHtml += "<li><strong>Snack:</strong> Greek Yogurt with Honey</li>";
                dietHtml += "<li><strong>Dinner:</strong> Lean Meat Stir-Fry with mixed vegetables</li>";
            }
        }
        
        dietHtml += "</ul><p style='color:#a0a0a0; font-size: 0.9rem;'>(Note: Calorie and Protein portions should be scaled to match your calculator results).</p>";
        dietOutput.innerHTML = dietHtml;
        dietResultWrapper.classList.add('active');
    });
}

// Customer Reviews Logic
const reviewForm = document.getElementById('review-form');
const reviewsList = document.getElementById('reviews-list');

// Default reviews data
const initialReviews = [
    { name: "Rahul Sharma", rating: 5, text: "Amazing gym! The trainers are super helpful and the equipment is top notch. Highly recommend the elite plan." },
    { name: "Priya Patel", rating: 4, text: "Great atmosphere and very clean. The zumba classes are a lot of fun." },
    { name: "Amit Kumar", rating: 5, text: "Best gym in Govandi. The vibe is exactly what I need to push my limits every day." }
];

function createReviewCard(review) {
    const card = document.createElement('div');
    card.className = 'review-card';
    
    // Generate stars
    let starsHtml = '';
    for(let i=0; i<5; i++) {
        if(i < review.rating) {
            starsHtml += '<i class="fas fa-star"></i>';
        } else {
            starsHtml += '<i class="far fa-star"></i>';
        }
    }
    
    const initial = review.name && review.name.length > 0 ? review.name.charAt(0).toUpperCase() : 'U';

    card.innerHTML = `
        <div class="review-header">
            <div class="review-avatar">${initial}</div>
            <div class="review-info">
                <h4>${review.name}</h4>
                <div class="review-stars">${starsHtml}</div>
            </div>
        </div>
        <p class="review-text">"${review.text}"</p>
    `;
    return card;
}

// Load initial reviews
if (reviewsList) {
    initialReviews.forEach(review => {
        reviewsList.appendChild(createReviewCard(review));
    });
}

// Handle form submission
if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('review-name').value;
        const rating = parseInt(document.getElementById('review-rating').value);
        const text = document.getElementById('review-text').value;
        
        if(name && text) {
            const newReview = { name, rating, text };
            const card = createReviewCard(newReview);
            
            // Add custom animation for newly added review
            card.style.animation = 'none';
            card.offsetHeight; /* trigger reflow */
            card.style.animation = 'fadeInReviewCard 0.5s ease forwards';
            
            // Prepend new review to the top
            reviewsList.insertBefore(card, reviewsList.firstChild);
            
            // Smooth scroll to the top of the reviews list
            reviewsList.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Reset form
            reviewForm.reset();
        }
    });
}

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = themeToggle.querySelector('i');
        
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });
}
