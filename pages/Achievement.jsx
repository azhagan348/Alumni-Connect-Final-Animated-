import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { Card } from "../components/ui/card";
import LiquidChrome from "./LiquidChrome";

// Define company data as a constant for better maintainability
const COMPANIES = [
	{ name: "TCS", src: "src/assets/tcs.jpeg", alt: "TCS logo" },
	{ name: "Amazon", src: "src/assets/amazon.png", alt: "Amazon logo" },
	{ name: "Autodesk", src: "src/assets/autodesk.png", alt: "Autodesk logo" },
	{ name: "Oracle", src: "src/assets/oracle.png", alt: "Oracle logo" },
	{
		name: "State Street Corporation",
		src: "src/assets/state street.png",
		alt: "State Street Corporation logo",
	},
	{
		name: "Larsen & Toubro",
		src: "src/assets/L&T.png",
		alt: "Larsen & Toubro logo",
	},
];

// Animation variants for reusability
const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { duration: 0.8, staggerChildren: 0.1 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const headerVariants = {
	hidden: { opacity: 0, y: -20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Achievement = () => {
	return (
		<div className="min-h-screen relative bg-transparent">
			{/* LiquidChrome Background */}
			<div className="fixed inset-0 z-0">
				<LiquidChrome
					baseColor={[0.05, 0.05, 0.1]}
					speed={0.3}
					amplitude={0.5}
					frequencyX={2.5}
					frequencyY={2.5}
					interactive={true}
				/>
			</div>

			{/* Content Container */}
			<motion.section
				className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 bg-transparent"
				variants={containerVariants}
				initial="hidden"
				animate="visible"
				aria-labelledby="alumni-placements"
			>
				<div className="max-w-7xl mx-auto">
					{/* Header */}
					<motion.div
						className="text-center mb-12"
						variants={headerVariants}
					>
						<h2
							id="alumni-placements"
							className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg"
						>
							Our Top{" "}
							<span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-blue-500">
								Alumni
							</span>{" "}
							Placed in:
						</h2>
						<div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
					</motion.div>

					{/* Company Grid */}
					<motion.div
						className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8"
						variants={containerVariants}
					>
						{COMPANIES.map((company, index) => (
							<motion.div
								key={company.name}
								variants={itemVariants}
								whileHover={{
									scale: 1.08,
									rotate: 1,
									transition: { duration: 0.3, ease: "easeOut" },
								}}
								whileTap={{ scale: 0.95 }}
								className="flex justify-center"
								role="listitem"
							>
								<Card
									className="p-6 sm:p-8 shadow-lg rounded-2xl flex items-center justify-center w-full h-32 sm:h-36 bg-white/10 backdrop-blur-lg hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-blue-400/50"
								>
									<img
										src={company.src}
										alt={company.alt}
										className="max-h-12 sm:max-h-14 max-w-full object-contain transition-all duration-300 hover:filter-none"
										loading="lazy"
									/>
								</Card>
							</motion.div>
						))}
					</motion.div>

					{/* View All Button (Uncomment to use) */}
					{/* <motion.div
            className="text-center mt-12"
            variants={itemVariants}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-blue-600/80 text-white rounded-full hover:bg-blue-700/80 transition-colors duration-300 font-medium shadow-lg hover:shadow-xl backdrop-blur-sm"
              aria-label="View all partner companies"
            >
              View all Partners
            </motion.button>
          </motion.div> */}
				</div>
			</motion.section>
		</div>
	);
};

Achievement.propTypes = {
	// No props are passed currently, but added for future extensibility
};

export default Achievement;