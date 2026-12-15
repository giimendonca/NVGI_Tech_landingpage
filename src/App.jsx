import AppHome from "./AppHome.jsx";
import Links from "./pages/Links.jsx";
import Privacy from "./pages/Privacy.jsx";
import NotFound from "./pages/NotFound.jsx";
export default function App(){
 const path=window.location.pathname.replace(/\/$/,"")||"/";
 if(path==="/links")return <Links/>;
 if(path==="/privacidade")return <Privacy/>;
 if(path==="/")return <AppHome/>;
 return <NotFound/>;
}
