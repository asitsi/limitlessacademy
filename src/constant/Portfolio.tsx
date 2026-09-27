"use client"
import Heading from '@/component/heading/Heading'
import React, { useEffect, useTransition } from 'react'
import { Image } from "@nextui-org/react";
import { getLimitlessImages } from '@/libs';


const Portfolio = () => {
  // const [selected, setSelected] = React.useState("photos");
  const [images, setImages] = React.useState([]);
  const [imagesError, setImagesError] = React.useState<string>("");
  const [isFetchingImages, startImagesTransition] = useTransition();

  const refetchImages = () => {
    setImagesError("");
    startImagesTransition(() => {
      getLimitlessImages()
        .then((response: { games: any; }) => {
          console.log("response", response);
          setImages(response?.games || []);
        })
        .catch(() => {
          setImagesError("Failed to load images.");
        });
    });
  };

  useEffect(() => {
    refetchImages();
  }, []);

  return (
    <>
      <Heading text={"PORTFOLIO"} />
      <div className='container bg-black'>
        <p className='content_paragraph text-5xl text-foreground'>Explore our portfolio of excellence at Limitless Cricket Academy, where your success stories come to life. From budding athletes to seasoned pros, we highlight the achievements and journeys of those who’ve excelled with our support. Discover how we’ve helped elevate cricket careers through dedication, passion, and expertise.</p>
        {isFetchingImages && (
          <p className='my-4 text-base text-foreground/70'>Loading images...</p>
        )}
        {/* {!isFetchingImages && imagesError && (
          <div className='my-4 rounded-md border border-red-500/30 bg-red-500/10 p-4'>
            <p className='text-red-500'>{imagesError}</p>
            <button
              onClick={refetchImages}
              className='mt-2 rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600'
            >
              Retry
            </button>
          </div>
        )} */}
        <div className="image-grid">
          {(images.length > 0 ? images : Data).map((elem, index) => {
            const { imageUrl } = elem;
            return (
              <div key={index}>
                <Image
                  alt="Card background"
                  className="potfolio-image"
                  fallbackSrc={imageUrl ?? ""}
                  src={imageUrl ?? ""}
                  height={1440}
                  width={1080}
                />
              </div>
            )
          })}
        </div>
      </div >
    </>
  )
}

export default Portfolio;


// const Galery = () => {
//   const [item, setItem] = React.useState(Data);
//   const filterItem = (catItem: string) => {
//     const updateItem = Data.filter((currentItem) => {
//       return currentItem.category === catItem;
//     });
//     setItem(updateItem);
//   };

//   return (
//     <div>
//       <div className="max-w-[900px] gap-2 grid grid-cols-12 grid-rows-2 px-8">
//         {item.map((elem, index) => {
//           const { image } = elem;
//           return (
//             <div
//               className="col-12 col-md-6 col-lg-6 col-xl-4"
//               key={index}
//             >
//               <Image
//                 isZoomed
//                 width={240}
//                 alt="NextUI Fruit Image with Zoom"
//                 src={image}
//                 className=''
//               />
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   )
// }

const Data = [
  {
    id: 1,
    imageUrl: "/assets/image1.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 2,
    imageUrl: "/assets/image2.webp",
    compImg: "/assets/com_image1.webp",
    category: "SHOP",
  },
  {
    id: 3,
    imageUrl: "/assets/image3.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 4,
    imageUrl: "/assets/image4.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 5,
    imageUrl: "/assets/image5.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 6,
    imageUrl: "/assets/Image6.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 7,
    imageUrl: "/assets/Image7.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 8,
    imageUrl: "/assets/Image8.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 9,
    imageUrl: "/assets/Image9.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 10,
    imageUrl: "/assets/Image10.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  {
    id: 11,
    imageUrl: "/assets/Image11.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
  // {
  //   id: 12,
  //   image: "/assets/Image12.webp",
  //   compImg: "/assets/com_image1.webp",
  //   category: "CLUB",
  // },
  {
    id: 13,
    imageUrl: "/assets/Image13.webp",
    compImg: "/assets/com_image1.webp",
    category: "CLUB",
  },
];