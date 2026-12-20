import React from 'react';
import {Link} from 'react-router-dom';
import V1Nav from '../v1/V1Nav';
export default function NotFound({withNavigation=true}){
 return <div className="v1-page">{withNavigation&&<V1Nav/>}<main className="assistant-page"><p className="v1-eyebrow">404</p><h1>Page not found.</h1><p>This page may have moved. Explore the engineering work or return to the homepage.</p><Link to="/v1">Return to portfolio</Link></main></div>;
}
