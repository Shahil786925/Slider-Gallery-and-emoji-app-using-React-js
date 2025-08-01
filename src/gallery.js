import React from 'react';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';

const images = [
  {
    original: 'https://picsum.photos/id/1015/600/400',
    thumbnail: 'https://picsum.photos/id/1015/150/100',
    description: 'Beautiful landscape',
  },
  {
    original: 'https://picsum.photos/id/1016/600/400',
    thumbnail: 'https://picsum.photos/id/1016/150/100',
    description: 'Serene mountains’ view',
  },
  {
    original: 'https://picsum.photos/id/1018/600/400',
    thumbnail: 'https://picsum.photos/id/1018/150/100',
    description: 'Forest in autumn',
  },
  {
    original: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUPIfiGgUML8G3ZqsNLHfaCnZK3I5g4tJabQ&s',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUPIfiGgUML8G3ZqsNLHfaCnZK3I5g4tJabQ&s',
    description: 'Forest in autumn',
  },
  {
    original: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZExXZfuy_mIpsM-T69cjwfWlNiY8MJK_shQ&s',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZExXZfuy_mIpsM-T69cjwfWlNiY8MJK_shQ&s',
    description: 'Forest in autumn',
  }
  // add more items...
];

export default function Gallery() {
  return (
    <div>
      <h2>Image Gallery</h2>
      <ImageGallery items={images} showPlayButton showFullscreenButton={false} />
    </div>
  );
}
