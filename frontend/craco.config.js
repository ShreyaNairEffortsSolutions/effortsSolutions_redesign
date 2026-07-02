module.exports = {
  devServer: {
    allowedHosts: "all",
    client: {
      webSocketURL: {
        protocol: "wss",
        hostname: "0.0.0.0",
        port: 443
      }
    }
  }
};
