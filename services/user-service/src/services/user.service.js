
import User from "../models/user.model.js";

// Create a profile for the authenticated user
export const createUserProfile = async (userId, profileData) => {
  const existingProfile = await User.findOne({
    authUserId: userId,
  });

  if (existingProfile) {
    throw new Error("User profile already exists");
  }

  const user = await User.create({
    authUserId: userId,
    phone: profileData.phone || "",
    avatar: profileData.avatar || "",
  });

  return user;
};

// Get logged-in user's profile
export const getUserProfile = async (userId) => {
  const user = await User.findOne({
    authUserId: userId,
  });

  if (!user) {
    throw new Error("User profile not found");
  }

  return user;
};

// Update logged-in user's profile
export const updateUserProfile = async (userId, profileData) => {
  const allowedUpdates = {};

  if (profileData.phone !== undefined) {
    allowedUpdates.phone = profileData.phone;
  }

  if (profileData.avatar !== undefined) {
    allowedUpdates.avatar = profileData.avatar;
  }

  if (profileData.preferences !== undefined) {
    allowedUpdates.preferences = profileData.preferences;
  }

  if (Object.keys(allowedUpdates).length === 0) {
    throw new Error("No valid profile fields provided");
  }

  const user = await User.findOneAndUpdate(
    { authUserId: userId },
    { $set: allowedUpdates },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!user) {
    throw new Error("User profile not found");
  }

  return user;
};

// Add delivery address
export const addAddress = async (userId, addressData) => {
  const user = await User.findOne({
    authUserId: userId,
  });

  if (!user) {
    throw new Error("User profile not found");
  }

  const shouldBeDefault =
    addressData.isDefault === true || user.addresses.length === 0;

  if (shouldBeDefault) {
    user.addresses.forEach((address) => {
      address.isDefault = false;
    });
  }

  user.addresses.push({
    ...addressData,
    isDefault: shouldBeDefault,
  });

  await user.save();

  return user.addresses[user.addresses.length - 1];
};

// Get all delivery addresses
export const getAddresses = async (userId) => {
  const user = await User.findOne({
    authUserId: userId,
  });

  if (!user) {
    throw new Error("User profile not found");
  }

  return user.addresses;
};

// Delete delivery address
export const deleteAddress = async (userId, addressId) => {
  const user = await User.findOne({
    authUserId: userId,
  });

  if (!user) {
    throw new Error("User profile not found");
  }

  const address = user.addresses.id(addressId);

  if (!address) {
    throw new Error("Address not found");
  }

  const wasDefault = address.isDefault;

  address.deleteOne();

  if (wasDefault && user.addresses.length > 0) {
    user.addresses[0].isDefault = true;
  }

  await user.save();

  return user.addresses;
};
