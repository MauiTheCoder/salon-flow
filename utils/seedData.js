import { format, subDays, addDays, addHours } from 'date-fns';

// Sample clients
export const sampleClients = [
  {
    first_name: "Emma",
    last_name: "Thompson",
    email: "emma.thompson@email.com",
    phone: "021-555-0123",
    date_of_birth: "1990-05-15",
    notes: "Prefers natural hair colors. Allergic to ammonia-based products.",
    total_spent: 1250.00,
    last_visit: format(subDays(new Date(), 7), "yyyy-MM-dd'T'HH:mm:ss"),
    status: "vip"
  },
  {
    first_name: "James",
    last_name: "Wilson",
    email: "james.wilson@email.com",
    phone: "021-555-0124",
    date_of_birth: "1985-08-22",
    notes: "Regular haircut every 4 weeks",
    total_spent: 680.00,
    last_visit: format(subDays(new Date(), 14), "yyyy-MM-dd'T'HH:mm:ss"),
    status: "active"
  },
  {
    first_name: "Sophia",
    last_name: "Martinez",
    email: "sophia.martinez@email.com",
    phone: "021-555-0125",
    date_of_birth: "1992-03-10",
    notes: "Loves bold colors and experimental styles",
    total_spent: 1850.00,
    last_visit: format(subDays(new Date(), 3), "yyyy-MM-dd'T'HH:mm:ss"),
    status: "vip"
  },
  {
    first_name: "Liam",
    last_name: "Brown",
    email: "liam.brown@email.com",
    phone: "021-555-0126",
    date_of_birth: "1988-11-30",
    notes: "Professional athlete, prefers early morning appointments",
    total_spent: 420.00,
    last_visit: format(subDays(new Date(), 21), "yyyy-MM-dd'T'HH:mm:ss"),
    status: "active"
  },
  {
    first_name: "Olivia",
    last_name: "Davis",
    email: "olivia.davis@email.com",
    phone: "021-555-0127",
    date_of_birth: "1995-07-18",
    notes: "New client, interested in balayage",
    total_spent: 180.00,
    last_visit: format(subDays(new Date(), 2), "yyyy-MM-dd'T'HH:mm:ss"),
    status: "active"
  },
  {
    first_name: "Noah",
    last_name: "Garcia",
    email: "noah.garcia@email.com",
    phone: "021-555-0128",
    date_of_birth: "1983-12-05",
    notes: "Business professional, needs quick service",
    total_spent: 320.00,
    last_visit: format(subDays(new Date(), 10), "yyyy-MM-dd'T'HH:mm:ss"),
    status: "active"
  }
];

// Sample staff
export const sampleStaff = [
  {
    first_name: "Sarah",
    last_name: "Johnson",
    email: "sarah.j@salonflow.com",
    phone: "021-555-0201",
    role: "stylist",
    specialties: ["haircut", "coloring", "styling"],
    hourly_rate: 45.00,
    commission_rate: 0.30,
    working_hours: {
      monday: { start: "09:00", end: "17:00" },
      tuesday: { start: "09:00", end: "17:00" },
      wednesday: { start: "09:00", end: "17:00" },
      thursday: { start: "09:00", end: "17:00" },
      friday: { start: "09:00", end: "17:00" },
      saturday: { start: "10:00", end: "16:00" }
    },
    is_active: true
  },
  {
    first_name: "Michael",
    last_name: "Chen",
    email: "michael.c@salonflow.com",
    phone: "021-555-0202",
    role: "colorist",
    specialties: ["coloring", "balayage", "highlights"],
    hourly_rate: 50.00,
    commission_rate: 0.35,
    working_hours: {
      tuesday: { start: "10:00", end: "18:00" },
      wednesday: { start: "10:00", end: "18:00" },
      thursday: { start: "10:00", end: "18:00" },
      friday: { start: "10:00", end: "18:00" },
      saturday: { start: "09:00", end: "17:00" }
    },
    is_active: true
  },
  {
    first_name: "Jessica",
    last_name: "Lee",
    email: "jessica.l@salonflow.com",
    phone: "021-555-0203",
    role: "esthetician",
    specialties: ["facial", "waxing", "eyebrows"],
    hourly_rate: 40.00,
    commission_rate: 0.25,
    working_hours: {
      monday: { start: "09:00", end: "17:00" },
      wednesday: { start: "09:00", end: "17:00" },
      thursday: { start: "09:00", end: "17:00" },
      friday: { start: "09:00", end: "17:00" },
      saturday: { start: "10:00", end: "16:00" }
    },
    is_active: true
  },
  {
    first_name: "Amanda",
    last_name: "Rodriguez",
    email: "amanda.r@salonflow.com",
    phone: "021-555-0204",
    role: "nail_technician",
    specialties: ["manicure", "pedicure", "nail art"],
    hourly_rate: 35.00,
    commission_rate: 0.30,
    working_hours: {
      monday: { start: "10:00", end: "18:00" },
      tuesday: { start: "10:00", end: "18:00" },
      wednesday: { start: "10:00", end: "18:00" },
      thursday: { start: "10:00", end: "18:00" },
      friday: { start: "10:00", end: "18:00" }
    },
    is_active: true
  }
];

// Sample services
export const sampleServices = [
  {
    name: "Women's Haircut",
    description: "Professional haircut with wash and style",
    category: "haircut",
    duration: 60,
    price: 65.00,
    is_active: true
  },
  {
    name: "Men's Haircut",
    description: "Classic men's haircut with styling",
    category: "haircut",
    duration: 30,
    price: 35.00,
    is_active: true
  },
  {
    name: "Full Color",
    description: "Complete hair coloring service",
    category: "coloring",
    duration: 120,
    price: 150.00,
    is_active: true
  },
  {
    name: "Balayage",
    description: "Hand-painted highlights for natural look",
    category: "coloring",
    duration: 180,
    price: 220.00,
    is_active: true
  },
  {
    name: "Highlights",
    description: "Traditional foil highlights",
    category: "coloring",
    duration: 150,
    price: 180.00,
    is_active: true
  },
  {
    name: "Blowout",
    description: "Professional wash and blow dry styling",
    category: "styling",
    duration: 45,
    price: 45.00,
    is_active: true
  },
  {
    name: "Deep Cleansing Facial",
    description: "Thorough facial treatment with extraction",
    category: "facial",
    duration: 60,
    price: 95.00,
    is_active: true
  },
  {
    name: "Manicure",
    description: "Classic manicure with polish",
    category: "manicure",
    duration: 45,
    price: 40.00,
    is_active: true
  },
  {
    name: "Pedicure",
    description: "Relaxing pedicure with polish",
    category: "pedicure",
    duration: 60,
    price: 55.00,
    is_active: true
  },
  {
    name: "Eyebrow Shaping",
    description: "Professional eyebrow waxing and shaping",
    category: "eyebrows",
    duration: 20,
    price: 25.00,
    is_active: true
  }
];

// Function to generate sample appointments
export const generateSampleAppointments = (clients, staff, services) => {
  const appointments = [];
  const statuses = ['scheduled', 'completed', 'in_progress', 'cancelled'];
  const paymentStatuses = ['pending', 'paid', 'refunded'];
  const paymentMethods = ['cash', 'card', 'online'];

  // Generate appointments for the past 30 days and next 14 days
  for (let i = -30; i <= 14; i++) {
    const numAppointmentsPerDay = Math.floor(Math.random() * 5) + 2; // 2-6 appointments per day

    for (let j = 0; j < numAppointmentsPerDay; j++) {
      const appointmentDate = addDays(new Date(), i);
      const hour = 9 + Math.floor(Math.random() * 8); // 9 AM to 5 PM
      const appointmentTime = addHours(appointmentDate, hour);

      const client = clients[Math.floor(Math.random() * clients.length)];
      const staffMember = staff[Math.floor(Math.random() * staff.length)];
      const service = services[Math.floor(Math.random() * services.length)];

      // Past appointments are more likely to be completed
      let status = i < 0
        ? (Math.random() > 0.2 ? 'completed' : statuses[Math.floor(Math.random() * statuses.length)])
        : 'scheduled';

      // Future appointments are scheduled
      if (i > 0) status = 'scheduled';
      // Today's appointments might be in progress
      if (i === 0 && Math.random() > 0.7) status = 'in_progress';

      const paymentStatus = status === 'completed'
        ? (Math.random() > 0.1 ? 'paid' : 'pending')
        : 'pending';

      appointments.push({
        client_id: client.id || `client_${clients.indexOf(client)}`,
        staff_id: staffMember.id || `staff_${staff.indexOf(staffMember)}`,
        service_id: service.id || `service_${services.indexOf(service)}`,
        appointment_date: format(appointmentTime, "yyyy-MM-dd'T'HH:mm:ss"),
        duration: service.duration,
        status: status,
        price: service.price,
        payment_status: paymentStatus,
        payment_method: paymentStatus === 'paid' ? paymentMethods[Math.floor(Math.random() * paymentMethods.length)] : null,
        notes: Math.random() > 0.7 ? "Client requested specific products" : "",
        client_notes: ""
      });
    }
  }

  return appointments;
};
