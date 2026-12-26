import image from './app-loader-light.png';
export default typeof image === 'string' ? image : image.src;
