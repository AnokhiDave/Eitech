import Contact from "../Model/contactModel.js";

export const createContact = async (req, res) => {
  try {
    const { firstName, lastName, phone, email, service, message } = req.body;

    const newContact = await Contact.create({
      firstName,
      lastName,
      phone,
      email,
      service,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your message was submitted successfully!",
      data: newContact,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
