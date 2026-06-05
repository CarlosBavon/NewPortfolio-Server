const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Project = require('./models/Project');
const Testimonial = require('./models/Testimonial');
const Blog = require('./models/Blog');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Project.deleteMany();
    await Testimonial.deleteMany();
    await Blog.deleteMany();

    const projects = await Project.create([
      {
        title: 'PorkyDelights',
        description: 'E-commerce & ordering platform with dynamic cart, admin dashboard, and payment simulation.',
        longDescription: 'Full-featured food ordering platform built with modern stack.',
        technologies: ['Next.js', 'Tailwind', 'Node.js', 'MongoDB', 'JWT'],
        liveUrl: 'https://porky-delights.vercel.app',
        featured: true,
        order: 1,
      },
      {
        title: 'BavDev Portfolio',
        description: 'Modern developer portfolio showcasing animations, project highlights, and blog integration.',
        longDescription: 'Professional portfolio with dark mode and smooth animations.',
        technologies: ['React', 'Framer Motion', 'Node.js', 'MongoDB'],
        liveUrl: 'https://bavdev.vercel.app',
        featured: true,
        order: 2,
      },
      {
        title: 'Mobile Delivery App',
        description: 'Cross-platform food delivery prototype with map integration and real-time order tracking.',
        longDescription: 'React Native mobile app with Expo and Google Maps.',
        technologies: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
        featured: true,
        order: 3,
      },
    ]);
    console.log('Projects seeded');

    const testimonials = await Testimonial.create([
      {
        name: 'John Kamau',
        position: 'CTO',
        company: 'TechKenya',
        content: 'Bavon delivered an exceptional full-stack solution. Outstanding attention to detail.',
        rating: 5,
      },
      {
        name: 'Sarah Wanjiku',
        position: 'Product Manager',
        company: 'Innovate Labs',
        content: 'Working with Bavon was a pleasure. He delivered ahead of schedule.',
        rating: 5,
      },
    ]);
    console.log('Testimonials seeded');

    const blogs = await Blog.create([
      {
        title: 'Building Scalable REST APIs with Node.js',
        slug: 'building-scalable-rest-apis-nodejs',
        excerpt: 'Learn best practices for building production-ready APIs.',
        content: 'Full blog content here...',
        tags: ['Node.js', 'API', 'Backend'],
        published: true,
      },
      {
        title: 'Modern React Patterns for 2024',
        slug: 'modern-react-patterns-2024',
        excerpt: 'Explore the latest React patterns.',
        content: 'Full blog content here...',
        tags: ['React', 'Frontend', 'JavaScript'],
        published: true,
      },
    ]);
    console.log('Blogs seeded');

    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();