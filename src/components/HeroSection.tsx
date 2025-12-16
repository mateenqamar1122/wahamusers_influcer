import { motion } from "framer-motion";

const HeroSection = () => {
    return (
        <section className="relative min-h-screen pt-24 pb-16 overflow-hidden flex flex-col justify-center bg-gradient-to-br from-white via-gray-50 to-purple-50">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                    className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-purple-200/30 rounded-full blur-xl"
                />
                <motion.div
                    animate={{
                        x: [0, -40, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                    className="absolute top-60 right-20 w-24 h-24 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-lg"
                />
                <motion.div
                    animate={{
                        x: [0, 20, 0],
                        y: [0, -40, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                    className="absolute bottom-40 left-1/3 w-20 h-20 bg-gradient-to-br from-pink-200/20 to-yellow-200/20 rounded-full blur-lg"
                />
            </div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                                                     <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-[1.1] mb-6 tracking-tight">
                            Where Growth Starts <br />
                            with Creators
                        </h1>

                        <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
                            A social media agency that turns clicks into connections. Let’s build your brand’s voice together. Let’s grow together!
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all"
                        >
                            Hire Influencers Now
                        </motion.button>
                    </motion.div>
                </div>

                {/* Floating Brand Cards Section */}
                <div className="relative w-full h-[300px] md:h-[400px] mt-6">
                    {/* Dyson - Far Left */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="absolute bottom-[30%] left-[1%] w-20 h-20 md:w-24 md:h-24 bg-pink-300 rounded-2xl flex items-center justify-center shadow-lg rotate-[-8deg] z-10"
                    >
                        <span className="font-bold text-xs md:text-sm text-gray-800">dyson</span>
                    </motion.div>

                    {/* KICKS - Large card Left */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="absolute bottom-[15%] left-[8%] w-32 h-40 md:w-40 md:h-48 bg-blue-400 rounded-2xl overflow-hidden shadow-xl rotate-[2deg] z-20"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop&q=60"
                            alt="Fashion"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-xs font-bold text-gray-800">KICKS</div>
                    </motion.div>

                    {/* WEEKDAY - Bottom Left */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="absolute bottom-[5%] left-[27%] w-28 h-28 md:w-32 md:h-32 bg-orange-300 rounded-2xl flex items-center justify-center shadow-xl rotate-[-4deg] z-10"
                    >
                        <span className="font-bold text-xs md:text-sm text-gray-800">WEEKDAY</span>
                    </motion.div>

                    {/* Center large feature card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="absolute bottom-[10%] left-1/2 transform -translate-x-1/2 w-48 h-48 md:w-60 md:h-60 bg-green-500 rounded-3xl overflow-hidden shadow-2xl z-30"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60"
                            alt="Shoes"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 w-3 h-3 bg-green-400 rounded-full"></div>
                    </motion.div>

                    {/* ASOS - Right */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="absolute bottom-[15%] right-[27%] w-36 h-36 md:w-44 md:h-44 bg-blue-300 rounded-2xl overflow-hidden shadow-xl rotate-[3deg] z-20"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1529139574466-a302d2d3f524?w=400&auto=format&fit=crop&q=60"
                            alt="Lifestyle"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 rounded text-xs font-bold text-gray-800">asos</div>
                    </motion.div>

                    {/* NINJA - Right */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="absolute bottom-[5%] right-[8%] w-28 h-28 md:w-32 md:h-32 bg-green-300 rounded-2xl flex items-center justify-center shadow-xl rotate-[-6deg] z-10"
                    >
                        <span className="font-bold text-xs md:text-sm text-gray-800">NINJA</span>
                    </motion.div>

                    {/* New Balance - Far Right */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="absolute bottom-[30%] right-[1%] w-24 h-24 md:w-28 md:h-28 bg-white rounded-2xl overflow-hidden shadow-xl rotate-[5deg] z-10"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&auto=format&fit=crop&q=60"
                            alt="Sport"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-2 right-2">
                            <div className="w-4 h-4 md:w-5 md:h-5 bg-black text-white rounded-full flex items-center justify-center text-[8px] font-bold">N</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
