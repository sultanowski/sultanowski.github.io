{
  pkgs,
  lib,
  config,
  ...
}:
{
  # https://devenv.sh/languages/
  languages.javascript = {
    enable = true;
    package = pkgs.nodejs_22;
    pnpm.enable = true;
    pnpm.install.enable = true;
  };

  # Cloudflare deployment tooling
  packages = [ pkgs.wrangler ];

  # See full reference at https://devenv.sh/reference/options/
}

