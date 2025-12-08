GitHub Repo: https://github.com/nukhaimong/vehicle-rental-system

Live Deployment:  https://vehicle-rental-system-theta-nine.vercel.app/

#Technology Stack: 
1. Node.js + TypeScript
2. Express.js (web framework)
3. PostgreSQL (database)
4. bcrypt (password hashing)
5. jsonwebtoken (JWT authentication)
6. node-cron(auto return in every hour to check expire date of rent_end_date)

#Features:
1. Registration: users can register as customer or admin with name, email, phone, role, and password(hashed)
2. Login/signin: user can loing and recieve token
3. Get Users Info: admin can see all users info and customer only see their own profile
4. Update users: admin can update any users details like role, and customer can update their info except role
5. Delete User: only admin can delete a user if any booking is not active with the user id
6. Add vehicle: only admin can create vehicles and evryone can see it
7. Get Vehicles: every user can see single or all vehicles even user who are not registerd
8. Update vehicle: only admin can update vehicle
9. Delete Vehicles: only admin can delete vehicle if any booking is not active with the vehicle id at the same time the availability_status of vehicle will be updated to 'available'
10. Create Bookings: users can create booking with customer_id and vehicle id, at the same time the availability_status of vehicle will be updated to 'booked'
11. Update Bookings: if customer cancelled the bookings the status of bookings will be changed to 'cancelled' and if admin does to any bookings status will be changed to 'returned' at the same time availability_status of vehicle will be updated to 'available'
12. Get Bookings: admin can see all bookings and customer can see their own
13. In every our code will run to check if the rent_end_date if expire or not. If does the the availability_status of vehicle will be updated to 'available'

#Setup and Usage Instruction

make .env file in root folder and make three of variable 

DATABASE_URL=pate your postgresql connection url

JWT_SECRET=write your secret here

PORT=give a port number

Thank You!

