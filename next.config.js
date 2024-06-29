// next.config.js
module.exports = {
  webpack: (config, { isServer }) => {
    // Add a new rule to handle WAV files
    config.module.rules.push({
      test: /\.wav$/,
      use: [
        {
          loader: "file-loader",
          options: {
            publicPath: "/_next",
            name: "static/sounds/[name].[hash].[ext]", // Adjust the output path and file name as needed
          },
        },
      ],
    });

    return config;
  },
  headers: async () => [
    {
      // Apply headers to all routes
      source: "/(.*)",
      headers: [
        {
          key: "Access-Control-Allow-Credentials",
          value: "true",
        },
        {
          key: "Access-Control-Allow-Origin",
          // Replace with your domain
          value: "*",
        },
        {
          key: "Access-Control-Allow-Methods",
          value: "GET,OPTIONS,PATCH,DELETE,POST,PUT",
        },
        {
          key: "Access-Control-Allow-Headers",
          value:
            "X-CSRF-Token, X-Requested-With, Accept, Accept- Version, Content - Length, Content - MD5, Content - Type, Date, X - Api - Version",
        },
      ],
    },
  ],
};
