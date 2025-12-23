import Service from "../Model/Service.js";
import slugify from "slugify";

/* ================= CREATE SINGLE SERVICE ================= */
export const createService = async (req, res) => {
  try {
    // AUTO SLUG GENERATION
    if (!req.body.slug && req.body.title) {
      req.body.slug = slugify(req.body.title, { lower: true });
    }

    const service = new Service(req.body);
    await service.save();

    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* ================= BULK CREATE ================= */
export const bulkCreateServices = async (req, res) => {
  try {
    const servicesWithSlug = req.body.map(item => ({
      ...item,
      slug: item.slug || slugify(item.title, { lower: true })
    }));

    const services = await Service.insertMany(servicesWithSlug);
    res.status(201).json(services);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* ================= GET ALL SERVICES ================= */
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().select(
      "title slug icon shortDescription"
    );
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET SERVICE BY SLUG ================= */
export const getServiceBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug });

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE SERVICE ================= */
export const updateService = async (req, res) => {
  try {
    if (req.body.title && !req.body.slug) {
      req.body.slug = slugify(req.body.title, { lower: true });
    }

    const updated = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* ================= DELETE SERVICE ================= */
export const deleteService = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Service deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
