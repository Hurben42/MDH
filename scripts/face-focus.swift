// Repère le visage de chaque héros dans son image de face (src/assets/heroes/<faction>/<nom>-se.png) et l'écrit
// dans src/assets/heroes/face-focus.json : { "<faction>/<nom>": { "x": %, "y": % } }, en % de l'image.
//
//   swift scripts/face-focus.swift
//
// La détection de visages de Vision ne reconnaît pas ces personnages dessinés ; on prend le point le plus
// « regardé » de la carte d'attention (VNGenerateAttentionBasedSaliencyImageRequest), qui tombe sur la tête dans la
// grande majorité des cas. Les ratés se corrigent à la main dans FACE_FOCUS (src/components/sprites.js), prioritaire.
import AppKit
import Foundation
import Vision

let root = "src/assets/heroes"
let fm = FileManager.default
var result: [String: [String: Int]] = [:]

for faction in (try? fm.contentsOfDirectory(atPath: root))?.sorted() ?? [] {
  let dir = "\(root)/\(faction)"
  for file in (try? fm.contentsOfDirectory(atPath: dir))?.sorted() ?? [] where file.hasSuffix("-se.png") {
    guard let img = NSImage(contentsOfFile: "\(dir)/\(file)"),
          let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
    // Sur un fond gris uni : la transparence ne doit pas compter comme un contraste.
    let w = cg.width, h = cg.height
    guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                              space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { continue }
    ctx.setFillColor(CGColor(red: 0.5, green: 0.5, blue: 0.5, alpha: 1))
    ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
    ctx.draw(cg, in: CGRect(x: 0, y: 0, width: w, height: h))
    guard let flat = ctx.makeImage() else { continue }

    let req = VNGenerateAttentionBasedSaliencyImageRequest()
    try? VNImageRequestHandler(cgImage: flat).perform([req])
    guard let obs = req.results?.first else { continue }
    let pb = obs.pixelBuffer
    CVPixelBufferLockBaseAddress(pb, .readOnly)
    let pw = CVPixelBufferGetWidth(pb), ph = CVPixelBufferGetHeight(pb), rb = CVPixelBufferGetBytesPerRow(pb)
    let base = CVPixelBufferGetBaseAddress(pb)!.assumingMemoryBound(to: Float32.self)
    var best: Float = -1, bx = 0, by = 0
    for y in 0..<ph { for x in 0..<pw { let v = base[y * rb / 4 + x]; if v > best { best = v; bx = x; by = y } } }
    CVPixelBufferUnlockBaseAddress(pb, .readOnly)

    let name = String(file.dropLast("-se.png".count))
    let x = Int(((Double(bx) + 0.5) / Double(pw) * 100).rounded())
    let y = Int(((Double(by) + 0.5) / Double(ph) * 100).rounded())
    result["\(faction)/\(name)"] = ["x": x, "y": y]
    print("\(faction)/\(name)", x, y)
  }
}

let enc = JSONEncoder()
enc.outputFormatting = [.prettyPrinted, .sortedKeys]
try enc.encode(result).write(to: URL(fileURLWithPath: "\(root)/face-focus.json"))
print("→ \(root)/face-focus.json (\(result.count) héros)")
