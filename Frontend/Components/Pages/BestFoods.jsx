import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaPinterest, FaInstagram } from "react-icons/fa";
import { BsBookmarkFill } from "react-icons/bs";
import { articles } from "../Global/data/articles";
import { Link } from "react-router-dom";

const BestFoods = () => {

   return (
               <>
               <div className="bg-white">
                   {/* Hero Section */}
                   <section
                       className="relative h-[70vh] bg-cover bg-center flex items-center justify-center"
                       style={{
                           backgroundImage:
                           "url('https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/IMG_3496bfree.jpg')",
                       }}>
       
                       <div className="absolute inset-0 bg-black/40"></div>
       
                       <div className="relative z-10 flex items-center justify-center h-full">
                           <h1 className="text-white text-5xl font-bold text-center">On The Trail of 6 Best Foods in North America</h1>
                       </div>
                   </section>
       
                   {/* Main Section */}
                   <div className="max-w-7xl mx-auto px-4 py-16">
                       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
       
                           {/* Left Side */}
                           <div className="lg:col-span-2">
       
                               <div className="space-y-8">
       
                                   
                                  <p className="text-gray-700">Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache fanny pack nostrud. Photo booth anim 8-bit hella, PBR 3 wolf moon beard Helvetica. Salvia esse nihil, flexitarian Truffaut synth art party deep v chillwave. Seitan High Life reprehenderit consectetur cupidatat kogi. Et leggings fanny pack, elit bespoke vinyl art party Pitchfork selfies master cleanse Kickstarter seitan retro. Drinking vinegar stumptown yr pop-up artisan sunt. Deep v cliche lomo biodiesel Neutra selfies. Shorts fixie consequat flexitarian four loko tempor duis single-origin coffee. Banksy, elit small batch freegan sed.</p>
                                   
       
                                   <img
                                   src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/nw6xremkxkg-nicolai-berntsen-1024x683.jpg"
                                   alt="car"
                                   className="w-full h-full object-cover rounded-sm"
                                   />
                                   <p className="text-gray-500 text-sm text-center">The road to success and the road to failure are almost exactly the same</p>
       
                                   <p className="text-gray-700">Exercitation photo booth stumptown tote bag Banksy, elit small batch freegan sed. Craft beer elit seitan exercitation, photo booth et 8-bit kale chips proident chillwave deep v laborum. Aliquip veniam delectus, Marfa eiusmod Pinterest in do umami readymade swag. Selfies iPhone Kickstarter, drinking vinegar jean vinegar stumptown yr pop-up artisan sunt. Craft beer elit seitan exercitation, photo booth,</p>
       
                                   <img
                                   src="https://themes-themegoods.b-cdn.net/grandcarrental/demo/wp-content/uploads/2017/01/pexels-photo-2.jpg"
                                   alt="car"
                                   className="w-full h-full object-cover rounded-sm"
                                   />
       
                                   <p className="text-gray-500 text-sm text-center">Emotional discomfort, when accepted, rises, crests and falls in a series of waves.</p>
       
                                   <div className="flex items-center justify-center gap-3 my-12">
                                       <div className="w-28 h-[1px] bg-teal-400"></div>
                                       <BsBookmarkFill className="text-teal-400 text-2xl" />
                                       <div className="w-28 h-[1px] bg-teal-400"></div>
                                   </div>
       
                                   <h1 className="text-3xl font-bold text-center">
                                       Design is a funny word. Some people think design means how it looks. But of course, if you dig deeper, it’s really how it works.
                                   </h1>
       
                                   <p className="text-gray-700">Foam padding in the insoles leather finest quality staple flat slip-on design pointed toe off-duty shoe. Black knicker lining concealed back zip fasten swing style high waisted double layer full pattern floral. Polished finish elegant court shoe work duty stretchy slingback strap mid kitten heel this ladylike design.</p>
       
                                   <p className="text-gray-700">See-through delicate embroidered organza blue lining luxury acetate-mix stretch pleat detailing. Leather detail shoulder contrastic colour contour stunning silhouette working peplum. Statement buttons cover-up tweaks patch pockets perennial lapel collar flap chest pockets topline stitching cropped jacket. Effortless comfortable full leather lining eye-catching unique detail to the toe low ‘cut-away’ sides clean and sleek. Polished finish elegant court shoe work duty stretchy slingback strap mid kitten heel this ladylike design.</p>
       
                                   <div className="max-w-6xl mx-auto px-4 py-12">
                                       {/* Tags */}
                                       <div className="flex flex-wrap gap-3 mb-8">
                                           <span className="px-6 py-1 border border-gray-300 rounded-full uppercase tracking-[2px] text-sm font-semibold hover:bg-teal-500 hover:text-white transition duration-300 cursor-pointer">#Accident</span>
                                           <span className="px-6 py-1 border border-gray-300 rounded-full uppercase tracking-[2px] text-sm font-semibold hover:bg-teal-500 hover:text-white transition duration-300 cursor-pointer">#Car Rental</span>
                                           <span className="px-6 py-1 border border-gray-300 rounded-full uppercase tracking-[2px] text-sm font-semibold hover:bg-teal-500 hover:text-white transition duration-300 cursor-pointer">#Tips</span>
                                       </div>
                                       
                                       {/* Author Card */}
                                       <div
                                       className="bg-white border border-gray-200 rounded-md shadow-sm
                                       p-6 flex flex-col md:flex-row items-center md:items-start gap-8">
                                           
                                           {/* Author Image */}
                                           <div className="flex-shrink-0">
                                               <img
                                               src="https://secure.gravatar.com/avatar/db6f032dce962144efc9b625779461a1?s=400&d=mm&r=g"
                                               alt="Author"
                                               className="w-32 h-32 rounded-full object-cover"
                                           />
                                   </div>
                                   
                                   {/* Author Details */}
                                   <div className="flex-1 text-center md:text-left">
                                       <p className="uppercase tracking-[4px] text-gray-400 text-sm font-semibold">Posted By</p>
       
                                       <h2 className="text-2xl font-semibold mt-2">Anna Kornikova</h2>
                                   
                                       <p className="text-gray-600 leading-6 text-md mt-2">
                                           Sit amet cursus nisl aliquam. Aliquam et elit eu nunc rhoncus
                                           viverra quis at felis. Sed do. Lorem ipsum dolor sit amet,
                                           consectetur. Nulla fringilla purus. Lorem ipsum dolor sit amet,
                                           consectetur adipisicing elit at leo dignissim congue.
                                       </p>
                                   </div>
                               </div>
       
                               <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
       
                               {/* Heading */}
                               <div className="mb-10">
                                   <h2 className="text-4xl font-bold text-gray-900">Leave A Reply</h2>
                                   
                                   <div className="w-full h-px bg-gray-300 mt-4"></div></div>
                                   
                                   <form className="space-y-8">
       
                                   {/* Comment */}
                                   <div>
                                       <label className="block text-lg font-medium text-gray-900 mb-3">Comment <span className="text-red-500">*</span></label>
       
                                       <textarea rows="10"
                                           placeholder="Write your comment..."
                                           className="w-full rounded-md border border-gray-300 p-5
                                           outline-none transition-all duration-300
                                           focus:border-teal-500 focus:ring-4 focus:ring-teal-100 resize-none"
                                       ></textarea>
                                   </div>
       
                                   {/* Inputs */}
                                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
       
                                       <div>
                                           <label className="block text-lg font-medium mb-3">Name <span className="text-red-500">*</span></label>
       
                                           <input type="text"
                                               placeholder="Your name"
                                               className="w-full rounded-md border border-gray-300 p-4
                                               outline-none transition-all duration-300
                                               focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                                           />
                                       </div>
       
                                  <div>
                                   
                                   <label className="block text-lg font-medium mb-3">Email <span className="text-red-500">*</span></label>
       
                                   <input type="email"
                                       placeholder="Your email"
                                       className="w-full rounded-md border border-gray-300 p-4
                                       outline-none transition-all duration-300
                                       focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                                   />
                               </div>
                               
                               <div>
                                   <label className="block text-lg font-medium mb-3">Website</label>
       
                                   <input type="url"
                                       placeholder="https://"
                                       className="w-full rounded-md border border-gray-300 p-4
                                       outline-none transition-all duration-300
                                       focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                                   />
                               </div>
       
                           </div>
       
                           {/* Checkbox */}
                           <div className="flex items-start gap-3">
       
                           <input
                               type="checkbox"
                               id="remember"
                               className="mt-1 w-5 h-5 accent-teal-500 cursor-pointer"
                           />
                           
                           <label htmlFor="remember" className="text-gray-700 leading-7 cursor-pointer">
                               Save my name, email, and website in this browser for the next
                               time I comment.
                           </label>
       
                       </div>
       
                       {/* Button */}
                       <button type="submit" className="bg-teal-500 text-white px-10 py-4 rounded-md
                           text-lg font-semibold
                           hover:bg-teal-600
                           hover:shadow-xl
                           hover:-translate-y-1
                           transition-all duration-300"
                       >Post Reply
                       </button>
                       </form>
                       </div>
       
                   </div>
               </div>
           <div>
       </div>
       </div>
        {/* RIGHT */}
               <div className="space-y-6 lg:sticky lg:top-24 self-start">
       
                   {/* Newsletter */}
                   <div className="bg-white border border-gray-200 rounded-md p-6 shadow-sm">
       
                       <h2 className="text-lg font-bold mb-3">
                           Newsletter
                       </h2>
       
                       <div className="h-px bg-gray-200 mb-3"></div>
       
                       <p className="text-gray-600 text-md mb-3 leading-5">
                           Don't miss a thing! Sign up to receive daily deals.
                       </p>
       
                       <input
                           type="email"
                           placeholder="Your Email Address"
                           className="w-full border border-gray-300 rounded-md p-3
                           focus:outline-none focus:ring-2 focus:ring-teal-400"
                       />
       
                       <button
                           className="w-full mt-4 bg-teal-500 text-white py-3 rounded-md
                           hover:bg-teal-600 transition"
                       >
                           Subscribe
                       </button>
       
                   </div>
       
                   {/* Recent Posts */}
       
                   <div className="bg-white border border-gray-200 rounded-md p-8 shadow-sm">
       
                       <h2 className="text-3xl font-bold mb-3">
                           Recent Posts
                       </h2>
       
                       <div className="h-px bg-gray-200 mb-6"></div>
       
                       {articles.map((post) => (
                           <Link 
                           to={`/${post.path}`}
                           key={post.id}
                           className="block">
                           <div className="flex gap-4 mb-8 cursor-pointer group">
                               <img
                                   src={post.image}
                                   alt=""
                                   className="w-20 h-20 rounded-full object-cover"
                               />
       
                               <div>
                                   <h3 className="font-bold text-lg group-hover:text-teal-500 transition">
                                       {post.title}
                                   </h3>
       
                                   <p className="text-gray-400 mt-2">
                                       {post.date}
                                   </p>
                               </div>
                           </div>
                           </Link>
                       ))}
       
                   </div>
       
                   <div className="border border-gray-200 rounded-lg p-5">
       
                     <h2 className="text-2xl font-bold mb-3">
                       Connect with Us
                     </h2>
       
                     <div className="border-b border-gray-200 mb-5"></div>
       
                     <div className="flex gap-9 text-xl">
                   <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white cursor-pointer">
                     <FaFacebookF />
                   </div>
       
                   <div className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 text-white cursor-pointer">
                     <FaTwitter />
                   </div>
       
                   <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white cursor-pointer">
                     <FaYoutube />
                   </div>
       
                   <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white cursor-pointer">
                     <FaPinterest />
                   </div>
       
                   <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 text-white cursor-pointer">
                     <FaInstagram />
                   </div>
       
                 </div>
                   </div>
       
               </div>
       </div>
       </div>
       </div>
               </>
           )
}

export default BestFoods;