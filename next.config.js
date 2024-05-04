// next.config.js
module.exports = {
    webpack: (config, { isServer }) => {
      // Add a new rule to handle WAV files
      config.module.rules.push({
        test: /\.wav$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              publicPath: '/_next',
              name: 'static/sounds/[name].[hash].[ext]', // Adjust the output path and file name as needed
            },
          },
        ],
      });
  
      return config;
    },
  };
  