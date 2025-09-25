export default function Footer(){
  return (
    <footer className="bg-gray-700 text-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold">Contact Us</h4>
            <p>Near Metro Station Piller No,75 Sikanderpur Gurgaon</p>
            <p>info@razasofarepair.in</p>
            <p>9015342622</p>
          </div>
          <div>
            <h4 className="font-bold">Our Services</h4>
            <ul className="text-sm space-y-1">
              <li>Sofa Repair</li>
              <li>Chair Upholstery</li>
              <li>Sofa Polishing</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Newsletter</h4>
            <p>Subscribe to our newsletter</p>
            <div className="mt-2"><input className="p-2 w-full rounded" placeholder="Enter Your Email" /></div>
          </div>
        </div>
        <div className="text-center mt-8 text-sm">© 2024 Raza Sofa Repair Services. All Rights Reserved.</div>
      </div>
    </footer>
  )
}