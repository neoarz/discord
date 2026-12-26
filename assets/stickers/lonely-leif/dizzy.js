import image from './dizzy.png';
export default typeof image === 'string' ? image : image.src;
