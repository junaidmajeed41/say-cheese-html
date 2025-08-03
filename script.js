// Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Check if user is already logged in
            const loggedInUser = localStorage.getItem('loggedInUser');
            if (loggedInUser) {
                document.getElementById('login-section').style.display = 'none';
                document.getElementById('system-view').style.display = 'block';
                document.getElementById('user-display').textContent = JSON.parse(loggedInUser).name + " (Admin)";
            }
            
            // Login functionality
            document.getElementById('login-btn').addEventListener('click', function() {
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                
                // Default admin credentials
                if (username === 'admin' && password === 'admin123') {
                    const user = {
                        id: 'admin',
                        name: 'Administrator',
                        role: 'admin',
                        email: 'admin@saycheese.com'
                    };
                    
                    localStorage.setItem('loggedInUser', JSON.stringify(user));
                    document.getElementById('login-section').style.display = 'none';
                    document.getElementById('system-view').style.display = 'block';
                    document.getElementById('user-display').textContent = user.name + " (Admin)";
                    
                    // Initialize time pickers
                    initTimePicker('start-time-display', 'start-time-picker', 'start-hours', 'start-minutes');
                    initTimePicker('end-time-display', 'end-time-picker', 'end-hours', 'end-minutes');
                    initBreakTimePicker();
                } else {
                    alert('Invalid username or password. Use admin/admin123 for demo.');
                }
            });
            
            // Logout functionality
            document.getElementById('logout-btn').addEventListener('click', function() {
                localStorage.removeItem('loggedInUser');
                location.reload();
            });
            
            // Initialize time pickers
            function initTimePicker(displayId, pickerId, hoursId, minutesId) {
                const timeDisplay = document.getElementById(displayId);
                const timePicker = document.getElementById(pickerId);
                const hoursColumn = document.getElementById(hoursId);
                const minutesColumn = document.getElementById(minutesId);
                
                // Clear existing options
                hoursColumn.innerHTML = '';
                minutesColumn.innerHTML = '';
                
                // Populate hours (00-23)
                for (let i = 0; i < 24; i++) {
                    const hour = i.toString().padStart(2, '0');
                    const hourOption = document.createElement('div');
                    hourOption.className = 'time-option';
                    hourOption.textContent = hour;
                    hourOption.dataset.value = hour;
                    hourOption.addEventListener('click', function() {
                        hoursColumn.querySelectorAll('.time-option').forEach(opt => {
                            opt.classList.remove('selected');
                        });
                        this.classList.add('selected');
                    });
                    hoursColumn.appendChild(hourOption);
                }
                
                // Populate minutes (00-59 in 5-min increments)
                for (let i = 0; i < 60; i += 5) {
                    const minute = i.toString().padStart(2, '0');
                    const minuteOption = document.createElement('div');
                    minuteOption.className = 'time-option';
                    minuteOption.textContent = minute;
                    minuteOption.dataset.value = minute;
                    minuteOption.addEventListener('click', function() {
                        minutesColumn.querySelectorAll('.time-option').forEach(opt => {
                            opt.classList.remove('selected');
                        });
                        this.classList.add('selected');
                    });
                    minutesColumn.appendChild(minuteOption);
                }
                
                // Set initial selected values
                const initialTime = timeDisplay.querySelector('span').textContent.split(':');
                const initialHour = initialTime[0];
                const initialMinute = initialTime[1];
                
                // Find and select initial hour
                hoursColumn.querySelectorAll('.time-option').forEach(opt => {
                    if (opt.dataset.value === initialHour) {
                        opt.classList.add('selected');
                        hoursColumn.scrollTop = opt.offsetTop - hoursColumn.offsetHeight/2 + opt.offsetHeight/2;
                    }
                });
                
                // Find and select initial minute
                minutesColumn.querySelectorAll('.time-option').forEach(opt => {
                    if (opt.dataset.value === initialMinute) {
                        opt.classList.add('selected');
                        minutesColumn.scrollTop = opt.offsetTop - minutesColumn.offsetHeight/2 + opt.offsetHeight/2;
                    }
                });
                
                // Toggle time picker visibility
                timeDisplay.addEventListener('click', function(e) {
                    e.stopPropagation();
                    timePicker.classList.toggle('active');
                });
                
                // Close picker when clicking outside
                document.addEventListener('click', function(e) {
                    if (!timePicker.contains(e.target) && e.target !== timeDisplay) {
                        timePicker.classList.remove('active');
                    }
                });
                
                // Confirm button
                timePicker.querySelector('.confirm').addEventListener('click', function() {
                    const selectedHour = hoursColumn.querySelector('.time-option.selected').dataset.value;
                    const selectedMinute = minutesColumn.querySelector('.time-option.selected').dataset.value;
                    timeDisplay.querySelector('span').textContent = `${selectedHour}:${selectedMinute}`;
                    timePicker.classList.remove('active');
                });
                
                // Cancel button
                timePicker.querySelector('.cancel').addEventListener('click', function() {
                    timePicker.classList.remove('active');
                });
            }
            
            // Initialize break time picker
            function initBreakTimePicker() {
                const breakOptions = document.querySelectorAll('.break-option');
                
                breakOptions.forEach(option => {
                    option.addEventListener('click', function() {
                        breakOptions.forEach(opt => {
                            opt.classList.remove('selected');
                        });
                        this.classList.add('selected');
                    });
                });
            }
            
            // Role switching
            document.getElementById('role-switch').addEventListener('change', function() {
                const role = this.value;
                document.querySelector('.admin-dashboard').style.display = 'none';
                document.querySelector('.salary-calculation-view').style.display = 'none';
                document.querySelector('.employee-dashboard').style.display = 'none';
                document.querySelector('.notification-settings-view').style.display = 'none';
                document.querySelector('.employee-management-view').style.display = 'none';
                document.querySelector('.add-employee-view').style.display = 'none';
                
                if(role === 'admin') {
                    document.querySelector('.admin-dashboard').style.display = 'block';
                    document.querySelector('.user-avatar').textContent = 'A';
                    document.querySelector('.user-info span').textContent = 'Admin (Administrator)';
                } else {
                    document.querySelector('.employee-dashboard').style.display = 'block';
                    document.querySelector('.user-avatar').textContent = 'JD';
                    document.querySelector('.user-info span').textContent = 'John Doe (Employee)';
                }
            });
            
            // Notification dropdown toggle
            document.querySelector('.notification-bell').addEventListener('click', function(e) {
                e.stopPropagation();
                document.querySelector('.notification-dropdown').classList.toggle('active');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                const dropdown = document.querySelector('.notification-dropdown');
                if (dropdown.classList.contains('active') && !e.target.closest('.notification-dropdown') && !e.target.closest('.notification-bell')) {
                    dropdown.classList.remove('active');
                }
            });
            
            // Toggle view
            document.getElementById('mobile-view').addEventListener('click', function() {
                document.querySelector('.mobile-view').style.display = 'block';
                document.querySelector('.header-controls').style.display = 'none';
                document.querySelector('.sidebar').style.display = 'none';
                this.classList.add('active');
                document.getElementById('desktop-view').classList.remove('active');
            });
            
            document.getElementById('desktop-view').addEventListener('click', function() {
                document.querySelector('.mobile-view').style.display = 'none';
                document.querySelector('.header-controls').style.display = 'flex';
                document.querySelector('.sidebar').style.display = 'block';
                this.classList.add('active');
                document.getElementById('mobile-view').classList.remove('active');
            });
            
            // Show notification modals
            setTimeout(() => {
                document.getElementById('notification-modal').style.display = 'flex';
            }, 3000);
            
            setTimeout(() => {
                const notification = document.getElementById('notification');
                notification.classList.add('show');
                
                setTimeout(() => {
                    notification.classList.remove('show');
                }, 5000);
            }, 8000);
            
            // Close modals
            document.querySelectorAll('.close-modal').forEach(btn => {
                btn.addEventListener('click', function() {
                    this.closest('.modal').style.display = 'none';
                });
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(e) {
                if(e.target.classList.contains('modal')) {
                    e.target.style.display = 'none';
                }
            });
            
            // Sidebar menu functionality
            const menuItems = document.querySelectorAll('.sidebar-menu li');
            menuItems.forEach(item => {
                item.addEventListener('click', function() {
                    if (this.id === 'logout-btn') return;
                    
                    menuItems.forEach(i => i.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Show appropriate view based on selection
                    const text = this.innerText.toLowerCase();
                    document.querySelector('.admin-dashboard').style.display = 'none';
                    document.querySelector('.salary-calculation-view').style.display = 'none';
                    document.querySelector('.employee-dashboard').style.display = 'none';
                    document.querySelector('.notification-settings-view').style.display = 'none';
                    document.querySelector('.employee-management-view').style.display = 'none';
                    document.querySelector('.add-employee-view').style.display = 'none';
                    
                    if(text.includes('dashboard')) {
                        document.querySelector('.admin-dashboard').style.display = 'block';
                    }
                    else if(text.includes('salary calculation')) {
                        document.querySelector('.salary-calculation-view').style.display = 'block';
                    }
                    else if(text.includes('employees')) {
                        document.querySelector('.employee-management-view').style.display = 'block';
                    }
                });
            });
            
            // Salary calculation
            document.getElementById('calculate-salary-btn').addEventListener('click', function() {
                const employeeName = document.querySelector('#employee-select option:checked').text.split(' (')[0];
                const month = document.querySelector('#salary-month option:checked').text;
                
                document.getElementById('employee-name').textContent = employeeName;
                document.getElementById('salary-month-display').textContent = month;
                document.getElementById('salary-breakdown').style.display = 'block';
                
                // Scroll to results
                document.getElementById('salary-breakdown').scrollIntoView({ behavior: 'smooth' });
            });
            
            // Salary estimation
            document.getElementById('estimate-salary-btn').addEventListener('click', function() {
                const month = document.querySelector('#estimator-month option:checked').text;
                const wage = parseFloat(document.getElementById('estimator-wage').value);
                
                // Calculate values based on wage
                const regularHours = 160;
                const overtimeHours = 12.5;
                const overtimeRate = wage * 1.25;
                const regularSalary = regularHours * wage;
                const overtimeBonus = overtimeHours * overtimeRate;
                const totalSalary = regularSalary + overtimeBonus;
                
                document.getElementById('estimate-month').textContent = month;
                document.getElementById('estimator-result').style.display = 'block';
                
                // Update the values in the estimator result
                const rows = document.querySelectorAll('#estimator-result .salary-row');
                rows[0].innerHTML = `<div>Estimated Regular Hours:</div><div>${regularHours} hours</div>`;
                rows[1].innerHTML = `<div>Hourly Wage:</div><div>€${wage.toFixed(2)}/hour</div>`;
                rows[2].innerHTML = `<div>Regular Salary:</div><div>€${regularSalary.toFixed(2)}</div>`;
                rows[3].innerHTML = `<div>Estimated Overtime:</div><div>${overtimeHours} hours</div>`;
                rows[4].innerHTML = `<div>Overtime Bonus:</div><div>€${overtimeBonus.toFixed(2)}</div>`;
                rows[5].innerHTML = `<div>Total Estimated Salary:</div><div>€${totalSalary.toFixed(2)}</div>`;
                
                // Scroll to results
                document.getElementById('estimator-result').scrollIntoView({ behavior: 'smooth' });
            });
            
            // Export to Excel functionality
            document.getElementById('export-excel-btn').addEventListener('click', function() {
                // Create a new workbook
                const wb = XLSX.utils.book_new();
                
                // Add Salary Breakdown sheet
                const salaryData = [
                    ["Salary Breakdown for " + document.getElementById('employee-name').textContent],
                    ["Month: " + document.getElementById('salary-month-display').textContent],
                    [],
                    ["Item", "Value"],
                    ["Total Regular Hours", "160 hours"],
                    ["Regular Hourly Rate", "€15.00/hour"],
                    ["Regular Salary", "€2,400.00"],
                    ["Overtime Hours (after 20:00)", "12.5 hours"],
                    ["Overtime Rate (25% bonus)", "€18.75/hour"],
                    ["Overtime Bonus", "€234.38"],
                    ["Total Gross Salary", "€2,634.38"]
                ];
                
                const salaryWS = XLSX.utils.aoa_to_sheet(salaryData);
                XLSX.utils.book_append_sheet(wb, salaryWS, "Salary Breakdown");
                
                // Add Shift Details sheet
                const shiftTable = document.querySelector('.salary-calculation-view table');
                const shiftData = XLSX.utils.table_to_sheet(shiftTable);
                XLSX.utils.book_append_sheet(wb, shiftData, "Shift Details");
                
                // Generate and download the file
                XLSX.writeFile(wb, "Salary_Report.xlsx");
                
                // Show success modal
                document.getElementById('export-modal').style.display = 'flex';
            });
            
            // Employee management
            document.getElementById('add-employee-btn').addEventListener('click', function() {
                document.querySelector('.employee-management-view').style.display = 'none';
                document.querySelector('.add-employee-view').style.display = 'block';
            });
            
            document.getElementById('cancel-add-employee').addEventListener('click', function() {
                document.querySelector('.add-employee-view').style.display = 'none';
                document.querySelector('.employee-management-view').style.display = 'block';
            });
            
            document.getElementById('save-employee').addEventListener('click', function() {
                const name = document.getElementById('emp-name').value;
                const email = document.getElementById('emp-email').value;
                const phone = document.getElementById('emp-phone').value;
                const position = document.getElementById('emp-position').value;
                const wage = document.getElementById('emp-wage').value;
                const password = document.getElementById('emp-password').value;
                
                if (!name || !email || !phone || !position || !wage || !password) {
                    alert('Please fill in all fields');
                    return;
                }
                
                // In a real system, you would save this to a database
                // Here we'll just add it to the table for demo purposes
                const table = document.getElementById('employees-table').getElementsByTagName('tbody')[0];
                const newRow = table.insertRow();
                
                newRow.innerHTML = `
                    <td>EMP${table.rows.length + 1}</td>
                    <td>${name}</td>
                    <td>${position}</td>
                    <td>${email}</td>
                    <td>${phone}</td>
                    <td>
                        <button class="btn btn-secondary"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-danger"><i class="fas fa-trash"></i></button>
                    </td>
                `;
                
                // Clear the form
                document.getElementById('emp-name').value = '';
                document.getElementById('emp-email').value = '';
                document.getElementById('emp-phone').value = '';
                document.getElementById('emp-position').value = '';
                document.getElementById('emp-wage').value = '';
                document.getElementById('emp-password').value = '';
                
                // Show success message
                alert('Employee added successfully!');
                
                // Return to employee list
                document.querySelector('.add-employee-view').style.display = 'none';
                document.querySelector('.employee-management-view').style.display = 'block';
            });
        });