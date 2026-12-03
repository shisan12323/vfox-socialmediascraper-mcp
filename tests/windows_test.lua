local plugin = require("vfox.test").load({os="windows",arch="amd64"})
assert(not pcall(function() plugin:PreInstall({version="0.1.1"}) end))
