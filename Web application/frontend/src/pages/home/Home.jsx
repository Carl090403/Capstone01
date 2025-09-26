<<<<<<< HEAD
import React from 'react'
import Banner from './Banner'
import Categories from './Categories'
const Home = () => {
  return (
    <>  
      <Banner />
      <Categories />
    </>
  
  )
}
=======
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ShoppingBag, Star, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

import Banner from './Banner';
import Categories from './Categories';

const Home = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: 'Wide Selection',
      description: 'Thousands of products across multiple categories'
    },
    {
      icon: Star,
      title: 'Quality Guaranteed',
      description: 'Only the best products from trusted sellers'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to your doorstep'
    },
    {
      icon: Shield,
      title: 'Secure Shopping',
      description: 'Your data and payments are always protected'
    }
  ];
>>>>>>> a05f0ba (Ajout des dernières modifications (Dashboard, Navbar, Auth, etc.))

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>ChaseCart - Your Smart Shopping Assistant</title>
        <meta
          name="description"
          content="Discover a smarter, faster way to shop with ChaseCart. Explore categories, enjoy secure shopping, and fast delivery."
        />
      </Helmet>

      {/* Section Banner */}
      <Banner />

      {/* Section Catégories */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
            Explore Categories
          </h2>
          <Categories />
        </div>
      </section>

      {/* Section Features */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Why Choose ChaseCart?
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              We're committed to providing you with the best shopping experience possible
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-effect p-6 rounded-xl text-center"
              >
                <feature.icon className="h-12 w-12 text-purple-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Call To Action */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-effect p-8 sm:p-12 rounded-2xl"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
              Ready to Start Shopping?
            </h2>
            <p className="text-lg sm:text-xl text-white/70 mb-8">
              Join thousands of satisfied customers and discover your next favorite product
            </p>
            <Link to="/shop">
              <Button size="lg" className="btn-gradient text-lg px-8 py-3">
                Browse Products
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
