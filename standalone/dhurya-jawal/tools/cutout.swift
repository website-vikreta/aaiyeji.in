// Cuts the person out of a photo on this Mac (no upload). Usage: swift tools/cutout.swift in.png out.png
import Vision
import CoreImage
let a = CommandLine.arguments, h = VNImageRequestHandler(url: URL(fileURLWithPath: a[1])), r = VNGenerateForegroundInstanceMaskRequest()
try h.perform([r])
guard let o = r.results?.first else { fatalError("nothing found") }
print("instances", o.allInstances.count)
let px = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: false)
try CIContext().writePNGRepresentation(of: CIImage(cvPixelBuffer: px), to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
