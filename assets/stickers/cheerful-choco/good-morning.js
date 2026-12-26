import image from './good-morning.png';
export default typeof image === 'string' ? image : image.src;
