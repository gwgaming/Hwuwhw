export default function HeroSteps(){
  const steps = [
    {title:'Drop Your Contact Information and Preferred Time', num:'01'},
    {title:'Confirmation from Raza Sofa Makers.', num:'02'},
    {title:'Our Raza Sofa Experts at Your Doorstep.', num:'03'},
    {title:'Online Payment After Job Completion.', num:'04'},
  ]
  return (
    <section className="bg-[#123546] text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center">Sofa Repair in 4 Easy Step</h1>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {steps.map(s=> (
            <div className="bg-white text-black p-8 rounded shadow" key={s.num}>
              <div className="text-xl font-bold text-orange-500">{s.num}.</div>
              <p className="mt-4">{s.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}