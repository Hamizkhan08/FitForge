// Quick fix script - Run this in browser console to reset data

// 1. Check current data
console.log('=== CURRENT DATA ===')
console.log('workoutPlans:', JSON.parse(localStorage.getItem('workoutPlans') || '[]'))
console.log('userProfile:', JSON.parse(localStorage.getItem('userProfile') || '{}'))
console.log('activePlanIndex:', localStorage.getItem('activePlanIndex'))

// 2. Clear all workout data
console.log('\n=== CLEARING DATA ===')
localStorage.removeItem('workoutPlans')
localStorage.removeItem('userProfile')
localStorage.removeItem('activePlanIndex')
console.log('✅ Data cleared')

// 3. Verify cleared
console.log('\n=== AFTER CLEAR ===')
console.log('workoutPlans:', localStorage.getItem('workoutPlans'))
console.log('userProfile:', localStorage.getItem('userProfile'))

console.log('\n✅ Done! Now go to http://localhost:5173/ and fill the form again')
