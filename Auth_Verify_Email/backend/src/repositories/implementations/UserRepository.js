import IUserRepository from "../contracts/IUserRepository.js";
import User from "../../models/user.model.js";

class UserRepository extends IUserRepository {
  async createUser(userData) {
    return await User.create(userData);
  }

  async findByEmail(email) {
    return await User.findOne({ email });
  }

  async findById(id) {
    return await User.findById(id);
  }
}

export default UserRepository;