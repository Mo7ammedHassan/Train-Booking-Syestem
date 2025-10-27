import { RequestHandler } from "express";
import { Trailer } from "../../../../models/trailer.model";

export const deleteTrailerById: RequestHandler<
  { id: string },
  { message: string }
> = async (req, res) => {
  const id = req.params.id;
  const trailer = await Trailer.findByIdAndDelete(id);
  if (trailer) {
    res.status(200).json({ message: "tmam masa7th" });
  } else {
    res
      .status(404)
      .json({ message: "ya 3am enat 3ayzny 2msa7 3arabea msh mogoda" });
  }
};
