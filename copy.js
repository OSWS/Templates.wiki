// Please rewrite this file when copy.

var fs = require('fs');
var extra = require('fs.extra');

var p = './';
var source = '0.2.8';
var target = '0.3.0';

extra.copyRecursive(p + source, p + target, function (error) {
    console.log(source, '>', target);
    
    var compile = function(path) {
        console.log(path);
        
        var dir = fs.readdirSync(p + source + path);
        
        for (var d in dir) {
            var stat = fs.statSync(p + source + path + dir[d]);
            
            if (stat.isFile()) {
                fs.renameSync(
                    p + target + path + source + dir[d].slice(source.length),
                    p + target + path + target + dir[d].slice(target.length)
                );
            } else if (stat.isDirectory()) {
                compile(path + dir[d] + '/');
            }
        }
    };
    
    compile('/');
});