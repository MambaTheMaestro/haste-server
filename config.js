{
    "documents": {
        "about": "./about.md"
    },
    "host": "0.0.0.0",
    "keyGenerator": {
        "type": "phonetic"
    },
    "keyLength": 10,
    "logging": [
        {
            "colorize": true,
            "level": "error",
            "type": "Console"
        }
    ],
    "maxLength": 400000,
    "port": 7770,
    "rateLimits": {
        "categories": {
            "normal": {
                "every": 60000,
                "totalRequests": 500
            }
        }
    },
    "recompressStaticAssets": true,
    "staticMaxAge": 86400,
    "storage": {
        "path": "./data",
        "type": "file"
    }
}