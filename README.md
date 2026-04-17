# Consoft ERP Adoption Monitoring System

A comprehensive, easy-to-use system for tracking and improving user adoption of the Consoft ERP platform.

## Features

✅ **User Adoption Monitoring Dashboard** - Real-time metrics on login frequency, module engagement, and training completion
✅ **Role-Based Training Modules** - Customized micro-learning for Finance, Warehouse, HR, and Sales departments  
✅ **ERP Challenge Training** - Interactive quiz with scoring and leaderboard tracking
✅ **Performance Analytics** - Charts and graphs showing adoption trends by department
✅ **Super-User Network** - Built-in support for peer-to-peer learning
✅ **XAMPP Compatible** - Runs on any local machine with XAMPP installed

## System Requirements

- **XAMPP** (Apache, MySQL, PHP)
- **Modern Web Browser** (Chrome, Firefox, Edge, Safari)
- **No Installation Required** - Just extract and run!

## Quick Start

### 1. Install XAMPP
Download from: https://www.apachefriends.org/download.html

### 2. Setup Database

1. Start XAMPP (Apache + MySQL)
2. Open phpMyAdmin: http://localhost/phpmyadmin
3. Create new database: `consoft_erp`
4. Import `database.sql` file
5. Or run SQL commands from `database.sql`

### 3. Place Files in XAMPP

```
C:\xampp\htdocs\consoft-erp-adoption-system\
```

(Windows path - adjust for Mac/Linux)

### 4. Access the System

Open your browser and go to:
```
http://localhost/consoft-erp-adoption-system/
```

## Login Credentials

**Demo Account:**
- Username: `admin`
- Password: `admin123`

## File Structure

```
consoft-erp-adoption-system/
│
├── index.html                    # Login page
├── dashboard.html                # Main monitoring dashboard
├── training.html                 # Training modules
├── challenge.html                # ERP challenge/quiz
│
├── css/
│   └── style.css                 # All styling
│
├── js/
│   ├── script.js                 # Login functionality
│   ├── dashboard.js              # Dashboard logic & charts
│   ├── training.js               # Training module logic
│   └── challenge.js              # Challenge quiz logic
│
├── api/
│   ├── login.php                 # Authentication
│   ├── dashboard.php             # Dashboard data
│   ├── training.php              # Training content
│   └── scoring.php               # Score saving
│
├── config/
│   └── db.php                    # Database connection
│
├── database.sql                  # Database schema
└── README.md                     # This file
```

## Main Components

### 1. Dashboard (`dashboard.html`)
- **Metrics Cards**: Active users, adoption rate, training completion, average scores
- **Live Charts**: Login frequency, module engagement, department adoption, training progress
- **Activity Log**: Real-time user activity monitoring

### 2. Training Modules (`training.html`)
- **4 Roles**: Finance, Warehouse, HR, Sales
- **4 Modules per Role**: Navigation, Data Entry, Reports, Advanced Features
- **Duration**: 15-25 minutes per module
- **Progress Tracking**: Visual progress bars

### 3. ERP Challenge (`challenge.html`)
- **10 Questions**: Covering ERP concepts and best practices
- **10 Points per Question**: 100 points total
- **Instant Scoring**: Automatic grading
- **Leaderboard**: Top performers tracking
- **Feedback**: Performance-based suggestions

## Key Metrics Tracked

1. **Adoption Rate** - % of active users
2. **Login Frequency** - Daily/weekly user access
3. **Module Engagement** - Time spent in each module
4. **Training Completion** - % of users completing training
5. **Challenge Performance** - Quiz scores and accuracy
6. **Department Metrics** - Adoption rates by department

## Customization

### Add New Modules
Edit `training.html` - Add new role cards and update `js/training.js`

### Modify Questions
Edit `js/challenge.js` - Update `questions` array

### Change Colors
Edit `css/style.css` - Update gradient colors and theme colors

### Add Database Persistence
Update `api/*.php` files to save data to MySQL

## Database Tables

- **users** - User accounts and profiles
- **modules** - Training module content
- **user_progress** - Module completion tracking
- **scores** - Challenge quiz scores
- **login_logs** - User activity logs

## API Endpoints

```
POST /api/login.php           - User authentication
GET  /api/dashboard.php       - Dashboard metrics
GET  /api/training.php        - Training modules
POST /api/scoring.php         - Save challenge scores
```

## Features in Detail

### Real-Time Monitoring
- Live dashboard updates every 30 seconds
- Active user tracking
- Login frequency monitoring
- Module engagement metrics

### Smart Training
- Role-specific content
- Micro-learning modules (15-25 min)
- Sandbox simulation environment
- Progress tracking per user

### Interactive Challenge
- Multiple choice questions
- Instant feedback
- Performance scoring
- Competitive leaderboard

### Adoption Analytics
- Department-level metrics
- Trend analysis over 4 weeks
- User segmentation
- ROI calculation ready

## Implementation Timeline (24 Weeks)

- **Week 1-4**: Discovery & Friction Mapping (use Dashboard)
- **Week 5-10**: UI/UX Optimization (all modules)
- **Week 11-16**: Role-Based Training (Training page)
- **Week 17-20**: Super-User Network (Challenge/scoring)
- **Week 21-24**: Evaluation & ROI (Dashboard analytics)

## Troubleshooting

### Can't access dashboard?
- Check XAMPP is running
- Verify MySQL is started
- Check file path in htdocs

### Charts not showing?
- Check Chart.js library loads (requires internet)
- Check browser console for errors

### Database errors?
- Verify database.sql was imported
- Check config/db.php credentials
- Ensure MySQL is running

### Login not working?
- Clear browser cache/cookies
- Try demo credentials: admin / admin123
- Check PHP error logs

## Support & Modifications

To add database persistence, update API files to include:
```php
// Connect to database
$conn = new mysqli($host, $user, $password, $database);

// Execute queries
$result = $conn->query($sql);

// Return JSON data
echo json_encode($result);
```

## License

Educational Project - Chinhoyi University of Technology

## Author

Reginald T. Masvosva (C23156985A)
Clue Technologies - Consoft ERP Project

---

**Ready to use! Extract files and start improving ERP adoption! 🚀**