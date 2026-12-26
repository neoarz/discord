import image from './app-loader.png';
export default typeof image === 'string' ? image : image.src;
