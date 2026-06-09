---
source: https://fullstackopen.com/en/part3/deploying_app_to_internet
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Proxy

Changes on the frontend have caused it to no longer work in development mode (when started with command _npm run dev_), as the connection to the backend does not work.

![Network dev tools showing a 404 on getting notes](https://fullstackopen.com/static/c2dc22eab2be6e45278c02055c079123/5a190/32new.png)

This is due to changing the backend address to a relative URL:

```js
const baseUrl = "/api/notes";
```

Because in development mode the frontend is at the address _localhost:5173_, the requests to the backend go to the wrong address _localhost:5173/api/notes_. The backend is at _localhost:3001_.

If the project was created with Vite, this problem is easy to solve. It is enough to add the following declaration to the _vite.config.js_ file of the frontend directory.

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  }, // +
});
```

After restarting, the React development environment will act as [proxy](https://vitejs.dev/config/server-options.html#server-proxy). If the React code makes an HTTP request to a path starting with _http://localhost:5173/api_, the request will be forwarded to the server at _http://localhost:3001_. Requests to other paths will be handled normally by the development server.

Now the frontend is also working correctly. It functions both in development mode and in production mode together with the server. Since from the frontend's perspective all requests are made to [http://localhost:5173](http://localhost:5173), which is the single origin, there is no longer a need for the backend's cors middleware. Therefore, we can remove references to the cors library from the backend's _index.js_ file and remove _cors_ from the project's dependencies:

```bash
npm remove cors
```

We have now successfully deployed the entire application to the internet. There are many other ways to implement deployments. For example, deploying the frontend code as its own application may be sensible in some situations, as it can facilitate the implementation of an automated [deployment pipeline](https://martinfowler.com/bliki/DeploymentPipeline.html). A deployment pipeline refers to an automated and controlled way to move code from the developer's machine through various tests and quality control stages to the production environment. This topic is covered in [part 11](https://fullstackopen.com/en/part11) of the course.

The current backend code can be found on [Github](https://github.com/fullstack-hy2020/part3-notes-backend/tree/part3-3), in the branch _part3-3_. The changes in frontend code are in _part3-1_ branch of the [frontend repository](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part3-1).
