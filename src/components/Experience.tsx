import  { experiences } from "../data/experience";


export default function Experience() {
    return (

        <section id="experience" className="py-20 px-6">

            {/* Section Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Experience
            </h2>

            <div className="max-w-4xl mx-auto space-y-6">
                {experiences.map((item)=> (
                    <div 
                        key = {item.role}
                        className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition">
                        
                        <h3 className="text-xl font-semibold">
                            {item.role}
                        </h3>

                        <p className="text-gray-600">
                            {item.company}
                        </p>

                        <p className="text-sm text-gray-500 mb-3">
                            {item.period}
                        </p>

                        <p className="text-gray-700">
                            {item.description}
                        </p>


                    </div>

                ))}
            </div>
        </section>

    )
}