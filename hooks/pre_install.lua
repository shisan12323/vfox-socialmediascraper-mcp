function PLUGIN:PreInstall(ctx)
    if RUNTIME.osType ~= "linux" then error("Only Linux is supported by this plugin version") end
    if ctx.version ~= "0.1.1" and ctx.version ~= "latest" then error("Only fixed archive 0.1.1 is supported") end
    return {
        version = "0.1.1",
        url = "https://github.com/aistudio12/socialmediascraper-mcp-node/releases/download/v0.1.1/socialmediascraper-mcp-0.1.1.tgz#/socialmediascraper-mcp-0.1.1.tar.gz",
        sha256 = "98d24faf67114de1596645e40f5808fe514c0acec27a0b8c410aa735439fcc0e",
        addition = { {
            name = "source-metadata",
            url = "https://github.com/aistudio12/socialmediascraper-mcp-node/archive/bd8a209862a32f5e713006b0451aa5ee10a4c816.tar.gz",
            sha256 = "9886a3f4bdc1f640d1734834692878d44a5a3bfdfb4e3022ab0a38f10537c457"
        } }
    }
end
