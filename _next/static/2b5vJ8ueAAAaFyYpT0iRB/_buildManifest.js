self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [
      {
        "source": "/:countryCode/products/:handle([^/.]+).md",
        "destination": "/:countryCode/products/:handle/markdown"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "accept",
            "value": ".*text/markdown.*"
          }
        ],
        "source": "/:countryCode/products/:handle([^/.]+)",
        "destination": "/:countryCode/products/:handle/markdown"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()