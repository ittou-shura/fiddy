// webpack.config.mjs
import createExpoWebpackConfigAsync from "@expo/webpack-config";

export default async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  // You can customize your config here
  return config;
}
