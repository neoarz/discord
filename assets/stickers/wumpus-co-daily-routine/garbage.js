import image from './garbage.png';
export default typeof image === 'string' ? image : image.src;
