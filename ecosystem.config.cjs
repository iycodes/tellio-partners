const path = require('path');
const envPath = path.resolve(__dirname, '.env');
const envConfig = require('dotenv').config({ path: envPath }).parsed;
module.exports = {
	apps: [
		{
			name: 'tellio-partners',
			// adapter-node outputs a build/ folder with an index.js entry
			script: './build/index.js',

			// optional, but nice if you run pm2 from elsewhere
			cwd: process.cwd(),

			// watch your own risk — usually OFF in prod
			watch: false,

			// how many instances: 0 = as many as CPU cores
			instances: 1,
			exec_mode: 'fork', // or "cluster"

			env: {
				...envConfig,
				NODE_ENV: 'production',
				PORT: 3009
			},
			error_file: './logs/web-err.log',
			out_file: './logs/web-out.log',
			merge_logs: true,
			log_date_format: 'YYYY-MM-DD HH:mm Z'
		}
	]
};
