
import {
  createUserProfile,
  getUserProfile,
  updateUserProfile,
  addAddress,
  getAddresses,
  deleteAddress,
} from "../services/user.service.js";

export const createProfile = async (req, res) => {
  try {
    const user = await createUserProfile(
      req.user.userId,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "User profile created successfully",
      data: user,
    });
  } catch (error) {
    const status = error.message === "User profile already exists"
      ? 409
      : 400;

    return res.status(status).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await getUserProfile(req.user.userId);

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await updateUserProfile(
      req.user.userId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });
  } catch (error) {
    const status = error.message === "User profile not found"
      ? 404
      : 400;

    return res.status(status).json({
      success: false,
      message: error.message,
    });
  }
};

export const createAddress = async (req, res) => {
  try {
    const address = await addAddress(
      req.user.userId,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Address added successfully",
      data: address,
    });
  } catch (error) {
    const status = error.message === "User profile not found"
      ? 404
      : 400;

    return res.status(status).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUserAddresses = async (req, res) => {
  try {
    const addresses = await getAddresses(req.user.userId);

    return res.status(200).json({
      success: true,
      data: addresses,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const removeAddress = async (req, res) => {
  try {
    const addresses = await deleteAddress(
      req.user.userId,
      req.params.addressId
    );

    return res.status(200).json({
      success: true,
      message: "Address deleted successfully",
      data: addresses,
    });
  } catch (error) {
    const status = error.message === "User profile not found" ||
      error.message === "Address not found"
      ? 404
      : 400;

    return res.status(status).json({
      success: false,
      message: error.message,
    });
  }
};
