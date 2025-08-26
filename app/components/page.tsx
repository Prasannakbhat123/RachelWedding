import Image from 'next/image';
import Navbar from './Navbar';

export default function About() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* About Section */}
            <section className="pt-20 pb-16 px-6 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                        {/* Left Content */}
                        <div className="flex-1 max-w-2xl">
                            <div className="text-center lg:text-left">
                                {/* Main Heading */}
                                <h1 className="mb-8">
                                    <span className="font-playfair text-5xl lg:text-6xl font-light text-gray-900 block leading-tight mb-4">
                                        I&apos;M RACHEL
                                    </span>
                                </h1>

                                {/* Elegant divider */}
                                <div className="w-24 h-px bg-gray-400 mx-auto lg:mx-0 mb-8"></div>

                                {/* Location subtitle */}
                                <p className="font-cormorant italic text-2xl lg:text-3xl text-gray-600 mb-6 leading-relaxed">
                                    detroit, northern michigan, & chicago wedding photographer
                                </p>

                                {/* Main description */}
                                <p className="font-lora text-xl lg:text-2xl text-gray-700 mb-12 leading-relaxed font-light">
                                    Celebrating weddings and anniversaries with rich color + intentional storytelling
                                </p>

                                {/* Secondary heading */}
                                <h2 className="font-playfair text-3xl lg:text-4xl font-light text-gray-900 mb-8 tracking-wide">
                                    GET TO KNOW ME
                                </h2>

                                {/* Personal story content */}
                                <div className="space-y-6 text-gray-600 font-lora text-lg leading-relaxed">
                                    <p>
                                        My passion for photography began over a decade ago, and since then, I&apos;ve had the honor
                                        of documenting hundreds of love stories across the Midwest. Each wedding is a unique
                                        celebration of two souls coming together, and I believe in capturing those moments
                                        with authenticity and artistry.
                                    </p>

                                    <p>
                                        Based between Detroit and Northern Michigan, I find inspiration in the diverse landscapes
                                        and vibrant communities that define this region. Whether it&apos;s an intimate lakeside ceremony
                                        or a grand ballroom celebration in Chicago, I approach each event with the same dedication
                                        to preserving your most precious memories.
                                    </p>

                                    <p>
                                        My style blends fine art photography with documentary storytelling, creating images
                                        that are both timeless and deeply personal. I believe your wedding photos should
                                        not only document your day but tell the story of your love in a way that will
                                        move you for generations to come.
                                    </p>
                                </div>

                                {/* Call to action button */}
                                <div className="mt-12">
                                    <button className="btn-outline group">
                                        <span className="group-hover:tracking-wider transition-all duration-300">
                                            LET&apos;S CONNECT
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="flex-1 max-w-md lg:max-w-lg order-first lg:order-last">
                            <div className="relative">
                                {/* Main portrait image */}
                                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                                    <Image
                                        src="/assets/rgpweb-5.jpg"
                                        alt="Rachel Grace Portrait"
                                        fill
                                        className="object-cover"
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                    {/* Subtle overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                                </div>

                                {/* Elegant decorative elements */}
                                <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-gray-300 rounded-full opacity-40 -z-10"></div>
                                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-200 rounded-full opacity-60 -z-10"></div>

                                {/* Royal corner flourishes */}
                                <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-gray-400 opacity-50"></div>
                                <div className="absolute -top-2 -right-2 w-8 h-8 border-r-2 border-t-2 border-gray-400 opacity-50"></div>
                                <div className="absolute -bottom-2 -left-2 w-8 h-8 border-l-2 border-b-2 border-gray-400 opacity-50"></div>
                                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-gray-400 opacity-50"></div>

                                {/* Elegant line accents */}
                                <div className="absolute top-1/3 -left-4 w-12 h-px bg-gradient-to-r from-gray-400 to-transparent opacity-60"></div>
                                <div className="absolute bottom-1/3 -right-4 w-12 h-px bg-gradient-to-l from-gray-400 to-transparent opacity-60"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values/Approach Section */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-6 lg:px-16">
                    <div className="text-center mb-16">
                        <h3 className="font-playfair text-3xl lg:text-4xl font-light text-gray-900 mb-6">
                            My Approach
                        </h3>
                        <div className="w-20 h-px bg-gray-400 mx-auto"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="w-16 h-16 border-2 border-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="font-cormorant italic text-2xl text-gray-600">A</span>
                            </div>
                            <h4 className="font-montserrat text-lg tracking-wide uppercase text-gray-900 mb-4">Authentic</h4>
                            <p className="font-lora text-gray-600 leading-relaxed">
                                Capturing genuine emotions and natural moments that reflect your true personalities and love story.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 border-2 border-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="font-cormorant italic text-2xl text-gray-600">T</span>
                            </div>
                            <h4 className="font-montserrat text-lg tracking-wide uppercase text-gray-900 mb-4">Timeless</h4>
                            <p className="font-lora text-gray-600 leading-relaxed">
                                Creating images with classic elegance that will remain beautiful and meaningful for generations.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 border-2 border-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="font-cormorant italic text-2xl text-gray-600">A</span>
                            </div>
                            <h4 className="font-montserrat text-lg tracking-wide uppercase text-gray-900 mb-4">Artistry</h4>
                            <p className="font-lora text-gray-600 leading-relaxed">
                                Blending technical excellence with creative vision to produce photographs that are truly works of art.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-16 bg-gray-900 text-white">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h3 className="font-playfair text-3xl lg:text-4xl font-light mb-6">
                        Ready to Tell Your Story?
                    </h3>
                    <div className="w-20 h-px bg-white mx-auto mb-8"></div>
                    <p className="font-lora text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                        I would love to learn more about your vision and how we can create something beautiful together.
                    </p>
                    <button className="border-2 border-white px-8 py-3 font-montserrat text-sm tracking-[0.2em] uppercase text-white hover:bg-white hover:text-gray-900 transition-all duration-300">
                        Start the Conversation
                    </button>
                </div>
            </section>
        </div>
    );
}

