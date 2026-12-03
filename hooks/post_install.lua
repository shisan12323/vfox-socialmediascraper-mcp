local function quote(s)
    return "'" .. string.gsub(s, "'", "'\"'\"'") .. "'"
end
function PLUGIN:PostInstall(ctx)
    if RUNTIME.osType ~= "linux" then error("Only Linux is supported") end
    local app = assert(ctx.sdkInfo[PLUGIN.name], "Missing main SDK context")
    local metadata = assert(ctx.sdkInfo["source-metadata"], "Missing verified source-metadata context")
    local code = os.execute("node " .. quote(RUNTIME.pluginDirPath .. "/libexec/install.cjs") .. " " .. quote(app.path) .. " " .. quote(metadata.path))
    if code ~= 0 and code ~= true then error("Verified npm installation failed") end
end
