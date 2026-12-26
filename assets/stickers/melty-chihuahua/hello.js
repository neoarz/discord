import image from './hello.png';
export default typeof image === 'string' ? image : image.src;
