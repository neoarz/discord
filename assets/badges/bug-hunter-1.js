import image from './bug-hunter-1.png';
export default typeof image === 'string' ? image : image.src;
