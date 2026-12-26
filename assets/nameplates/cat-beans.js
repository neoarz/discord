import image from './cat-beans.png';
export default typeof image === 'string' ? image : image.src;
